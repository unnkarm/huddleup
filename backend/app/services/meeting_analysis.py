from typing import TypedDict

from app.services.gemini_client import generate_json

_SCHEMA = {
    "type": "object",
    "properties": {
        "overview": {"type": "string"},
        "key_takeaways": {"type": "array", "items": {"type": "string"}},
        "next_steps": {"type": "array", "items": {"type": "string"}},
    },
    "required": ["overview", "key_takeaways", "next_steps"],
}

_SYSTEM_INSTRUCTION = (
    "You are an assistant that writes crisp, executive-ready meeting summaries. "
    "Given a timestamped meeting transcript, produce a 2-4 sentence overview of what was "
    "discussed and decided, 3-5 concise key_takeaways (each one sentence), and 2-5 next_steps "
    "phrased as 'Person to do X by Y' when an owner or deadline is mentioned. Be specific and "
    "avoid restating the obvious. Do not invent information that isn't in the transcript."
)


class MeetingSummaryDict(TypedDict):
    overview: str
    key_takeaways: list[str]
    next_steps: list[str]


def generate_summary(transcript_text: str) -> MeetingSummaryDict:
    result = generate_json(
        prompt=f"Meeting transcript:\n\n{transcript_text}",
        response_schema=_SCHEMA,
        system_instruction=_SYSTEM_INSTRUCTION,
    )
    return {
        "overview": result.get("overview", ""),
        "key_takeaways": result.get("key_takeaways", []),
        "next_steps": result.get("next_steps", []),
    }
