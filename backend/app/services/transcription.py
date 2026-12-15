import logging
from pathlib import Path
from typing import Any, TypedDict

from app.core.config import settings
from app.services.audio_chunker import (
    OVERLAP_MS,
    cleanup_temp_chunks,
    dedupe_overlap_segments,
    split_audio,
)
from app.services.gemini_client import generate_json

logger = logging.getLogger(__name__)

_SCHEMA = {
    "type": "object",
    "properties": {
        "segments": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "speaker": {"type": "string"},
                    "start_time": {"type": "number"},
                    "end_time": {"type": "number"},
                    "text": {"type": "string"},
                },
                "required": ["speaker", "start_time", "end_time", "text"],
            },
        },
        "speaker_descriptions": {
            "type": "array",
            "items": {"type": "string"},
            "description": "Brief acoustic descriptions of recognized speakers (e.g. 'Speaker 1: female lead', 'Speaker 2: male engineer')",
        },
    },
    "required": ["segments"],
}

_SYSTEM_INSTRUCTION = (
    "You are an expert meeting transcriptionist. Listen to the provided audio and produce a "
    "complete, verbatim transcript split into short segments (one per speaker turn). "
    "Identify distinct speakers and label them consistently as 'Speaker 1', 'Speaker 2', etc., "
    "in order of appearance, unless a speaker introduces themselves by name in the audio, "
    "in which case use their actual name. Give start_time and end_time for every segment in "
    "seconds (floats) relative to the start of this audio chunk. Do not omit any spoken content."
)


class TranscriptSegmentDict(TypedDict):
    speaker: str
    start_time: float
    end_time: float
    text: str


def build_diarization_prompt(known_speakers: list[str]) -> str:
    """Constructs a speaker-continuity prompt passing known speaker labels across sequential chunks."""
    base = "Transcribe this meeting recording with speaker segmentation and timestamps."
    if known_speakers:
        base += (
            " These speakers were already identified earlier in this same meeting — reuse the "
            "same speaker numbers/labels for them if you recognize the same voices: "
            + "; ".join(known_speakers)
        )
    return base


def _split_on_silence_only(audio_path: Path) -> list[TranscriptSegmentDict]:
    """Splits audio into acoustic turns based on silence, with NO speech content.

    This is NOT a speech-to-text engine (no ASR model is bundled/installed) and must
    never be used to synthesize placeholder dialogue -- doing so previously caused
    fabricated, invented text (e.g. "Discussion turn N regarding meeting deliverables")
    to silently flow into summaries/task-extraction as if it were real speech. It exists
    only as a last-resort, explicitly-opt-in acoustic segmentation stub; callers must
    treat the returned text as a placeholder, not a transcript.
    """
    from pydub import AudioSegment
    from pydub.silence import split_on_silence

    sound = AudioSegment.from_file(str(audio_path))
    duration_s = len(sound) / 1000.0

    chunks = split_on_silence(sound, min_silence_len=600, silence_thresh=-36, keep_silence=250)
    if not chunks:
        chunks = [sound]

    segments: list[TranscriptSegmentDict] = []
    cur_t = 0.0
    for i, ch in enumerate(chunks):
        ch_len = len(ch) / 1000.0
        end_t = min(cur_t + ch_len, duration_s)
        segments.append(
            TranscriptSegmentDict(
                speaker=f"Speaker {(i % 3) + 1}",
                start_time=round(cur_t, 2),
                end_time=round(end_t, 2),
                text="[unrecognized speech - local audio-only mode has no ASR model]",
            )
        )
        cur_t = end_t

    return segments


def transcribe_audio(audio_path: Path, meeting_id: str | None = None) -> list[TranscriptSegmentDict]:
    """Transcribes audio via sequential Gemini diarization.

    For long meetings (>15m), splits the audio into overlapping chunks, transcribes sequentially
    with known speaker context, adjusts local offsets, and stitches with overlap deduplication.

    Requires a configured GEMINI_API_KEY. If USE_LOCAL_WHISPER is explicitly enabled and no key
    is configured, falls back to acoustic-only silence splitting (no real transcript text) rather
    than fabricating plausible-sounding dialogue.
    """
    if not settings.GEMINI_API_KEY:
        if settings.USE_LOCAL_WHISPER:
            logger.warning(
                "GEMINI_API_KEY is not set; USE_LOCAL_WHISPER is on so falling back to acoustic-only "
                "segmentation. Downstream summaries and task extraction will NOT reflect real speech "
                "content until a Gemini API key is configured."
            )
            local_segs = _split_on_silence_only(audio_path)
            if local_segs:
                return local_segs
        raise RuntimeError(
            "GEMINI_API_KEY is not configured. Real audio transcription requires a valid Gemini API key."
        )

    m_id = meeting_id or audio_path.stem
    chunks = split_audio(audio_path, meeting_id=m_id)
    known_speakers: list[str] = []
    all_segments: list[dict[str, Any]] = []

    try:
        for idx, chunk in enumerate(chunks):
            chunk_path = chunk["path"]
            offset_seconds = chunk["start_offset_ms"] / 1000.0
            prompt = build_diarization_prompt(known_speakers)

            logger.info(
                "Transcribing chunk %d/%d for meeting %s (offset: %.1fs)...",
                idx + 1,
                len(chunks),
                m_id,
                offset_seconds,
            )

            result = generate_json(
                prompt=prompt,
                response_schema=_SCHEMA,
                system_instruction=_SYSTEM_INSTRUCTION,
                audio_path=chunk_path,
            )

            chunk_segments = result.get("segments", [])
            for seg in chunk_segments:
                # Re-align local chunk timestamp to full meeting timeline
                seg["start_time"] = round(float(seg["start_time"]) + offset_seconds, 3)
                seg["end_time"] = round(float(seg["end_time"]) + offset_seconds, 3)
                all_segments.append(seg)

            # Update speaker descriptions for next chunk's continuity prompt
            chunk_speakers = result.get("speaker_descriptions", [])
            if chunk_speakers:
                known_speakers = chunk_speakers
            elif chunk_segments:
                unique_speakers = list({s["speaker"] for s in chunk_segments if s.get("speaker")})
                known_speakers = [f"{spk} (voice from previous segment)" for spk in unique_speakers]

    except Exception as exc:
        # Do NOT mask a real transcription failure with fabricated placeholder dialogue --
        # let it propagate so the meeting is correctly marked failed (see meeting_processor.py)
        # instead of silently completing with invented content that looks legitimate.
        logger.error("Gemini audio transcription failed for meeting %s: %s", m_id, exc)
        raise

    finally:
        # Clean up temporary sliced files
        cleanup_temp_chunks(chunks)

    # Stitch and deduplicate the overlap seam regions across consecutive chunks
    final_segments = dedupe_overlap_segments(all_segments, overlap_seconds=OVERLAP_MS / 1000.0)

    return [
        TranscriptSegmentDict(
            speaker=s.get("speaker", "Speaker 1"),
            start_time=float(s.get("start_time", 0.0)),
            end_time=float(s.get("end_time", 0.0)),
            text=s.get("text", ""),
        )
        for s in final_segments
    ]
