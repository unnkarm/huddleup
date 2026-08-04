import logging
import uuid

from app.core.celery_app import celery_app
from app.database.session import SessionLocal
from app.models.decision import Decision
from app.models.meeting import Meeting, MeetingStatus, MeetingSummary
from app.models.notification import Notification, NotificationType
from app.models.task import Task, TaskPriority
from app.models.transcript import TranscriptSegment
from app.services.gemini_client import embed_texts
from app.services.meeting_analysis import generate_summary
from app.services.storage import resolve_local_path
from app.services.task_extraction import extract_tasks_and_decisions
from app.services.transcript_utils import segments_to_text
from app.services.transcription import transcribe_audio

logger = logging.getLogger(__name__)


@celery_app.task(name="process_meeting", bind=True, max_retries=2)
def process_meeting(self, meeting_id: str) -> None:
    db = SessionLocal()
    try:
        meeting = db.get(Meeting, uuid.UUID(meeting_id))
        if meeting is None:
            logger.error("Meeting %s not found, aborting processing", meeting_id)
            return

        meeting.status = MeetingStatus.processing
        db.commit()

        audio_path = resolve_local_path(meeting.audio_url)

        # 1. Transcription + speaker segmentation
        raw_segments = transcribe_audio(audio_path)
        if not raw_segments:
            raise ValueError("Transcription returned no segments")

        # 2. Embed each segment for later semantic search / chat retrieval
        texts = [s["text"] for s in raw_segments]
        embeddings = embed_texts(texts)

        segment_rows: list[TranscriptSegment] = []
        for seg, embedding in zip(raw_segments, embeddings):
            row = TranscriptSegment(
                meeting_id=meeting.id,
                speaker=seg["speaker"],
                start_time=seg["start_time"],
                end_time=seg["end_time"],
                text=seg["text"],
                embedding=embedding,
            )
            db.add(row)
            segment_rows.append(row)
        db.flush()

        transcript_text = segments_to_text(segment_rows)
        duration = int(max((s.end_time for s in segment_rows), default=0))
        meeting.duration_seconds = duration

        # 3. Summary
        summary_data = generate_summary(transcript_text)
        db.add(
            MeetingSummary(
                meeting_id=meeting.id,
                overview=summary_data["overview"],
                key_takeaways=summary_data["key_takeaways"],
                next_steps=summary_data["next_steps"],
            )
        )

        # 4. Tasks & decisions
        participant_names = list({s.speaker for s in segment_rows})
        raw_tasks, raw_decisions = extract_tasks_and_decisions(transcript_text, participant_names)

        for t in raw_tasks:
            priority = t.get("priority", "medium")
            if priority not in (p.value for p in TaskPriority):
                priority = "medium"
            db.add(
                Task(
                    meeting_id=meeting.id,
                    title=t.get("title", "Untitled task"),
                    assignee_name=t.get("assignee_name"),
                    due_date=t.get("due_date"),
                    priority=TaskPriority(priority),
                    transcript_timestamp=t.get("transcript_timestamp"),
                )
            )

        for d in raw_decisions:
            db.add(
                Decision(
                    meeting_id=meeting.id,
                    topic=d.get("topic", "Decision"),
                    outcome=d.get("outcome", ""),
                    transcript_timestamp=d.get("transcript_timestamp"),
                )
            )

        meeting.status = MeetingStatus.completed
        db.add(
            Notification(
                user_id=meeting.created_by,
                type=NotificationType.meeting_processed,
                message=f"'{meeting.title}' has finished processing.",
                meeting_id=meeting.id,
            )
        )
        db.commit()

    except Exception as exc:  # noqa: BLE001
        db.rollback()
        logger.exception("Failed to process meeting %s", meeting_id)
        meeting = db.get(Meeting, uuid.UUID(meeting_id))
        if meeting is not None:
            meeting.status = MeetingStatus.failed
            meeting.failure_reason = str(exc)
            db.add(
                Notification(
                    user_id=meeting.created_by,
                    type=NotificationType.meeting_failed,
                    message=f"Processing failed for '{meeting.title}'.",
                    meeting_id=meeting.id,
                )
            )
            db.commit()
        raise
    finally:
        db.close()
