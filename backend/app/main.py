import logging

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text

import app.models  # noqa: F401  (registers all models on Base.metadata)
from app.api.routes import auth, chat, meetings, search, tasks, users, workspaces
from app.core.config import settings
from app.database.base import Base
from app.database.session import engine

logging.basicConfig(level=logging.INFO)

app = FastAPI(title="MeetPilot AI API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(users.router)
app.include_router(workspaces.router)
app.include_router(meetings.router)
app.include_router(tasks.router)
app.include_router(search.router)
app.include_router(chat.router)


@app.on_event("startup")
def on_startup() -> None:
    # Ensures the pgvector extension exists before any table using Vector columns
    # is created. In production, prefer an Alembic migration over create_all.
    with engine.begin() as conn:
        conn.execute(text("CREATE EXTENSION IF NOT EXISTS vector"))
    Base.metadata.create_all(bind=engine)


@app.get("/health", tags=["health"])
def health_check() -> dict[str, str]:
    return {"status": "ok"}
