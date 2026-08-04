# MeetPilot AI

AI-powered meeting intelligence platform. Upload a recording and MeetPilot transcribes it,
summarizes it, extracts tasks and decisions, and lets you chat with the meeting.

```
meetpilot/
├── frontend/     existing React/Vite app (uses mockData.ts today)
├── backend/      FastAPI + PostgreSQL(pgvector) + Redis + Celery
└── docker-compose.yml
```

## Stack

- **API**: FastAPI, SQLAlchemy 2.0, JWT auth
- **DB**: PostgreSQL + pgvector (semantic search over transcripts)
- **Queue**: Redis + Celery (background meeting processing)
- **AI**: Google Gemini — audio transcription with speaker diarization, meeting
  summarization, task/decision extraction, embeddings, and meeting chat

## Quickstart

1. Copy the env file and add your Gemini API key:

   ```bash
   cp backend/.env.example backend/.env
   # edit backend/.env and set GEMINI_API_KEY, JWT_SECRET_KEY
   ```

2. Start everything:

   ```bash
   docker compose up --build
   ```

   This brings up Postgres (with pgvector enabled automatically on API startup),
   Redis, the FastAPI backend on `:8000`, a Celery worker, and the frontend dev
   server on `:3000`.

3. API docs: http://localhost:8000/docs

## How a meeting gets processed

```
POST /api/v1/meetings/upload  (multipart: workspace_id, title, file)
        │
        ▼
Meeting row created, status = "queued", audio saved to disk
        │
        ▼
Celery task `process_meeting` queued via Redis
        │
        ▼
Gemini transcribes audio → diarized, timestamped segments
        │
        ▼
Each segment embedded (text-embedding-004) and stored with pgvector
        │
        ▼
Gemini generates overview / key takeaways / next steps
        │
        ▼
Gemini extracts tasks + decisions from the transcript
        │
        ▼
status = "completed" (or "failed" with a reason + notification)
```

Meeting chat (`POST /api/v1/meetings/{id}/chat`) embeds the question, retrieves the
most similar transcript segments for that meeting via `pgvector`'s cosine distance,
and asks Gemini to answer using only that context — citing a timestamp back.

## API summary

| Method | Path | Notes |
|---|---|---|
| POST | `/api/v1/auth/register` | |
| POST | `/api/v1/auth/login` | |
| POST | `/api/v1/auth/refresh` | |
| GET | `/api/v1/users/me` | |
| POST | `/api/v1/workspaces` | |
| GET | `/api/v1/workspaces` | |
| POST | `/api/v1/workspaces/{id}/invite` | invite by email; user must already exist |
| GET | `/api/v1/workspaces/{id}/members` | |
| PATCH | `/api/v1/workspaces/{id}/members/{user_id}` | change role |
| POST | `/api/v1/meetings/upload` | multipart upload, kicks off processing |
| GET | `/api/v1/meetings?workspace_id=` | |
| GET / DELETE | `/api/v1/meetings/{id}` | |
| GET | `/api/v1/meetings/{id}/transcript` | |
| GET | `/api/v1/meetings/{id}/summary` | |
| GET | `/api/v1/meetings/{id}/tasks` | |
| GET | `/api/v1/meetings/{id}/decisions` | |
| PATCH | `/api/v1/tasks/{id}` | update status/priority/due date/assignee |
| GET | `/api/v1/search?q=&workspace_id=` | meetings, transcripts, tasks, decisions |
| POST / GET | `/api/v1/meetings/{id}/chat` | ask a question / fetch history |

## What's intentionally simplified for now

- **Migrations**: tables are created via `Base.metadata.create_all()` on API
  startup rather than Alembic. Fine for getting started; move to Alembic
  migrations before you have real production data to protect.
- **Storage**: audio files are saved to local disk (`app/services/storage.py`).
  The function signature is written so swapping in S3 later doesn't touch any
  calling code.
- **Frontend wiring**: the `frontend/` app still reads from `src/data/mockData.ts`.
  Its data shapes were used as the source of truth for the backend's models and
  schemas, so wiring it up should mostly be swapping mock data reads for `fetch`
  calls against the endpoints above.
- **Notifications**: rows are written to a `notifications` table
  (meeting processed/failed, and the model supports task-assigned) but there's
  no push/websocket delivery yet — the frontend would poll or you'd add a
  websocket route later.

## Local dev without Docker

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
# run Postgres (with pgvector) and Redis yourself, then:
uvicorn app.main:app --reload
celery -A app.core.celery_app.celery_app worker --loglevel=info   # separate terminal
```
