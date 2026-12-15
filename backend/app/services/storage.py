from contextlib import contextmanager
import logging
from pathlib import Path
import tempfile
import uuid
from typing import Iterator

from fastapi import UploadFile

from app.core.config import settings

logger = logging.getLogger(__name__)


def _audio_dir() -> Path:
    path = Path(settings.STORAGE_DIR) / "audio"
    path.mkdir(parents=True, exist_ok=True)
    return path


def is_s3_enabled() -> bool:
    return (
        settings.STORAGE_BACKEND.lower() == "s3"
        and bool(settings.S3_BUCKET)
        and bool(settings.S3_ACCESS_KEY_ID)
        and bool(settings.S3_SECRET_ACCESS_KEY)
    )


def _get_s3_client():
    import boto3
    from botocore.config import Config

    kwargs: dict = {
        "service_name": "s3",
        "region_name": settings.S3_REGION or "auto",
        "aws_access_key_id": settings.S3_ACCESS_KEY_ID,
        "aws_secret_access_key": settings.S3_SECRET_ACCESS_KEY,
        "config": Config(signature_version="s3v4"),
    }
    if settings.S3_ENDPOINT_URL:
        kwargs["endpoint_url"] = settings.S3_ENDPOINT_URL
    return boto3.client(**kwargs)


def _parse_s3_url(storage_url: str) -> tuple[str, str]:
    raw = storage_url.removeprefix("s3://")
    bucket, _, key = raw.partition("/")
    if not bucket or not key:
        raise ValueError(f"Invalid S3 storage URL: {storage_url}")
    return bucket, key


def build_object_key(meeting_id: uuid.UUID, filename: str | None) -> str:
    suffix = Path(filename or "").suffix or ".bin"
    return f"audio/{meeting_id}{suffix}"


def create_presigned_upload_url(
    meeting_id: uuid.UUID,
    filename: str,
    content_type: str = "audio/mpeg",
    expires_in: int = 900,
) -> dict[str, str]:
    """Generates a direct-to-S3/R2 pre-signed PUT URL when S3 is configured, else returns local fallback hint."""
    if not is_s3_enabled():
        return {
            "backend": "local",
            "upload_url": "",
            "storage_url": "",
            "method": "MULTIPART",
        }

    key = build_object_key(meeting_id, filename)
    client = _get_s3_client()
    upload_url = client.generate_presigned_url(
        "put_object",
        Params={
            "Bucket": settings.S3_BUCKET,
            "Key": key,
            "ContentType": content_type,
        },
        ExpiresIn=expires_in,
    )
    return {
        "backend": "s3",
        "upload_url": upload_url,
        "storage_url": f"s3://{settings.S3_BUCKET}/{key}",
        "method": "PUT",
    }


def create_presigned_download_url(storage_url: str, expires_in: int = 3600) -> str:
    bucket, key = _parse_s3_url(storage_url)
    client = _get_s3_client()
    return client.generate_presigned_url(
        "get_object",
        Params={"Bucket": bucket, "Key": key},
        ExpiresIn=expires_in,
    )


def save_upload(file: UploadFile, meeting_id: uuid.UUID) -> str:
    """Saves an uploaded audio/video file to S3/R2 (when enabled) or local disk and returns a storage URL."""
    if is_s3_enabled():
        key = build_object_key(meeting_id, file.filename)
        client = _get_s3_client()
        file.file.seek(0)
        client.upload_fileobj(
            file.file,
            settings.S3_BUCKET,
            key,
            ExtraArgs={"ContentType": file.content_type or "application/octet-stream"},
        )
        return f"s3://{settings.S3_BUCKET}/{key}"

    suffix = Path(file.filename or "").suffix or ".bin"
    dest = _audio_dir() / f"{meeting_id}{suffix}"
    with dest.open("wb") as out:
        while chunk := file.file.read(1024 * 1024):
            out.write(chunk)
    return f"local://{dest}"


def save_bytes(data: bytes, meeting_id: uuid.UUID, ext: str = ".m4a", content_type: str = "audio/mp4") -> str:
    """Persists raw bytes (e.g., Zoom cloud recording import) to S3/R2 or local disk."""
    clean_ext = ext if ext.startswith(".") else f".{ext}"
    if is_s3_enabled():
        key = f"audio/{meeting_id}{clean_ext}"
        client = _get_s3_client()
        client.put_object(
            Bucket=settings.S3_BUCKET,
            Key=key,
            Body=data,
            ContentType=content_type,
        )
        return f"s3://{settings.S3_BUCKET}/{key}"

    dest = _audio_dir() / f"{meeting_id}{clean_ext}"
    dest.write_bytes(data)
    return f"local://{dest}"


def resolve_local_path(storage_url: str) -> Path:
    """Turns a `local://...` URL back into a filesystem Path for processing."""
    if not storage_url.startswith("local://"):
        raise ValueError(f"Unsupported storage backend for URL: {storage_url}")
    raw = storage_url.removeprefix("local://")
    path = Path(raw)
    if path.exists():
        return path
    # Support legacy relative filename format from zoom_service (local://<uuid>.ext)
    alt = Path(settings.STORAGE_DIR) / raw
    if alt.exists():
        return alt
    alt_audio = _audio_dir() / raw
    if alt_audio.exists():
        return alt_audio
    return path


@contextmanager
def materialize_audio_path(storage_url: str) -> Iterator[Path]:
    """Yields a local filesystem Path for audio processing, downloading S3/R2 objects to a temp file when needed."""
    if storage_url.startswith("local://"):
        yield resolve_local_path(storage_url)
        return

    if storage_url.startswith("s3://"):
        bucket, key = _parse_s3_url(storage_url)
        suffix = Path(key).suffix or ".bin"
        client = _get_s3_client()
        with tempfile.NamedTemporaryFile(suffix=suffix, delete=False) as tmp:
            tmp_path = Path(tmp.name)
        try:
            client.download_file(bucket, key, str(tmp_path))
            yield tmp_path
        finally:
            try:
                tmp_path.unlink(missing_ok=True)
            except Exception:
                pass
        return

    raise ValueError(f"Unsupported storage backend for URL: {storage_url}")


def delete_stored_audio(storage_url: str | None) -> None:
    if not storage_url:
        return
    try:
        if storage_url.startswith("local://"):
            path = resolve_local_path(storage_url)
            if path.exists():
                path.unlink()
        elif storage_url.startswith("s3://"):
            bucket, key = _parse_s3_url(storage_url)
            client = _get_s3_client()
            client.delete_object(Bucket=bucket, Key=key)
    except Exception as exc:
        logger.warning("Failed deleting stored audio %s: %s", storage_url, exc)
