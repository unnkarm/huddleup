import json
import mimetypes
from functools import lru_cache
from pathlib import Path
from typing import Any

from google import genai
from google.genai import types

from app.core.config import settings


@lru_cache
def get_client() -> genai.Client:
    return genai.Client(api_key=settings.GEMINI_API_KEY)


def generate_json(
    prompt: str,
    response_schema: dict[str, Any],
    system_instruction: str | None = None,
    audio_path: Path | None = None,
) -> Any:
    """Calls Gemini and parses a JSON response constrained to `response_schema`.

    If `audio_path` is given, the audio file is attached as an additional
    input part (used for transcription).
    """
    client = get_client()

    contents: list[Any] = []
    if audio_path is not None:
        mime_type, _ = mimetypes.guess_type(str(audio_path))
        audio_bytes = audio_path.read_bytes()
        contents.append(types.Part.from_bytes(data=audio_bytes, mime_type=mime_type or "audio/mpeg"))
    contents.append(prompt)

    response = client.models.generate_content(
        model=settings.GEMINI_TEXT_MODEL if audio_path is None else settings.GEMINI_AUDIO_MODEL,
        contents=contents,
        config=types.GenerateContentConfig(
            system_instruction=system_instruction,
            response_mime_type="application/json",
            response_schema=response_schema,
            temperature=0.2,
        ),
    )
    return json.loads(response.text)


def generate_text(prompt: str, system_instruction: str | None = None) -> str:
    client = get_client()
    response = client.models.generate_content(
        model=settings.GEMINI_TEXT_MODEL,
        contents=[prompt],
        config=types.GenerateContentConfig(system_instruction=system_instruction, temperature=0.3),
    )
    return response.text or ""


def embed_text(text: str, task_type: str = "RETRIEVAL_DOCUMENT") -> list[float]:
    client = get_client()
    response = client.models.embed_content(
        model=settings.GEMINI_EMBEDDING_MODEL,
        contents=[text],
        config=types.EmbedContentConfig(task_type=task_type),
    )
    return list(response.embeddings[0].values)


def embed_texts(texts: list[str], task_type: str = "RETRIEVAL_DOCUMENT") -> list[list[float]]:
    if not texts:
        return []
    client = get_client()
    response = client.models.embed_content(
        model=settings.GEMINI_EMBEDDING_MODEL,
        contents=texts,
        config=types.EmbedContentConfig(task_type=task_type),
    )
    return [list(e.values) for e in response.embeddings]
