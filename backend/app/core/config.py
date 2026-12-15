from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    # Database
    DATABASE_URL: str = "postgresql+psycopg2://meetpilot:meetpilot@localhost:5432/meetpilot"

    # Redis / Celery
    REDIS_URL: str = "redis://localhost:6379/0"
    CELERY_BROKER_URL: str = "redis://localhost:6379/0"
    CELERY_RESULT_BACKEND: str = "redis://localhost:6379/1"

    # Auth (Legacy JWT & Clerk)
    JWT_SECRET_KEY: str = "dev-secret-change-me"
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 14

    # Clerk Auth
    CLERK_PUBLISHABLE_KEY: str = ""
    CLERK_SECRET_KEY: str = ""
    CLERK_JWKS_URL: str = ""
    CLERK_ISSUER_URL: str = ""
    # Only enable for offline local dev when Clerk JWKS is unavailable
    ALLOW_UNVERIFIED_JWT: bool = False


    # Gemini & AI Configuration (Configurable Quotas & Models)
    GEMINI_API_KEY: str = ""
    GEMINI_TEXT_MODEL: str = "gemini-2.5-flash"
    GEMINI_AUDIO_MODEL: str = "gemini-2.5-flash"
    GEMINI_FALLBACK_MODEL: str = "gemini-3-flash-preview"
    # Dedicated embedding model - embed_content requires an embedding-family model,
    # NOT a chat/generation model like GEMINI_TEXT_MODEL.
    GEMINI_EMBEDDING_MODEL: str = "gemini-embedding-001"
    GEMINI_RPM_LIMIT: int = 15
    GEMINI_TPM_LIMIT: int = 1000000
    GEMINI_RPD_LIMIT: int = 1500

    # Local Zero-Cost Inference Engines (degraded fallbacks only - no real Gemini
    # quality). Default to false so meetings actually get transcribed and embedded
    # by Gemini rather than silently fabricated/hashed placeholder data.
    USE_LOCAL_WHISPER: bool = False
    USE_LOCAL_EMBEDDINGS: bool = False


    # Storage (local | s3)
    STORAGE_BACKEND: str = "local"
    STORAGE_DIR: str = "./storage"
    S3_BUCKET: str = ""
    S3_ENDPOINT_URL: str = ""
    S3_REGION: str = "auto"
    S3_ACCESS_KEY_ID: str = ""
    S3_SECRET_ACCESS_KEY: str = ""
    S3_PUBLIC_BASE_URL: str = ""

    # App URLs & Billing (Stripe)
    APP_BASE_URL: str = "http://localhost:3000"
    STRIPE_SECRET_KEY: str = ""
    STRIPE_WEBHOOK_SECRET: str = ""
    STRIPE_PRICE_STARTUP_MONTHLY: str = ""
    STRIPE_PRICE_STARTUP_ANNUAL: str = ""
    STRIPE_PRICE_PRO_MONTHLY: str = ""
    STRIPE_PRICE_PRO_ANNUAL: str = ""

    # Transactional Email (Resend)
    RESEND_API_KEY: str = ""
    RESEND_FROM_EMAIL: str = "MeetPilot AI <notifications@meetpilot.ai>"

    # CORS
    CORS_ORIGINS: str = "http://localhost:3000,http://localhost:5173"

    # Third-Party Integrations & Encryption at rest
    ENCRYPTION_SECRET_KEY: str = "meetpilot-super-fernet-secret-32-chars-long!"
    GOOGLE_CLIENT_ID: str = ""
    GOOGLE_CLIENT_SECRET: str = ""
    GOOGLE_REDIRECT_URI: str = "http://localhost:3000/oauth/google/callback"
    ZOOM_CLIENT_ID: str = ""
    ZOOM_CLIENT_SECRET: str = ""
    ZOOM_REDIRECT_URI: str = "http://localhost:3000/oauth/zoom/callback"
    ZOOM_WEBHOOK_SECRET_TOKEN: str = ""

    @property
    def cors_origins_list(self) -> list[str]:
        return [o.strip() for o in self.CORS_ORIGINS.split(",") if o.strip()]



@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()
