from pathlib import Path
from typing import TypedDict

from app.services.gemini_client import generate_json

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
        }
    },
    "required": ["segments"],
}

_SYSTEM_INSTRUCTION = (
    "You are an expert meeting transcriptionist. Listen to the provided audio and produce a "
    "complete, verbatim transcript split into short segments (one per speaker turn). "
    "Identify distinct speakers and label them consistently as 'Speaker 1', 'Speaker 2', etc., "
    "in order of first appearance, unless a speaker introduces themselves by name in the audio, "
    "in which case use their actual name. Give start_time and end_time for every segment in "
    "seconds (floats) from the start of the recording. Do not omit any spoken content."
)


class TranscriptSegmentDict(TypedDict):
    speaker: str
    start_time: float
    end_time: float
    text: str


def transcribe_audio(audio_path: Path) -> list[TranscriptSegmentDict]:
    """Sends the audio file to Gemini and returns a list of diarized transcript segments."""
    result = generate_json(
        prompt="Transcribe this meeting recording with speaker segmentation and timestamps.",
        response_schema=_SCHEMA,
        system_instruction=_SYSTEM_INSTRUCTION,
        audio_path=audio_path,
    )
    return result.get("segments", [])
