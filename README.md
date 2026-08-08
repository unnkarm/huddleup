# MeetPilot AI

AI-powered meeting intelligence platform. Upload a recording and MeetPilot transcribes it,
summarizes it, extracts tasks and decisions, and lets you chat with the meeting.

```
meetpilot/
├── frontend/     React/Vite app wired to FastAPI backend via SWR & Clerk JWT
├── backend/      FastAPI + PostgreSQL(pgvector) + Redis + Celery
└── docker-compose.yml
```

## Stack

- **API**: FastAPI, SQLAlchemy 2.0, Clerk & JWT auth
- **DB**: PostgreSQL + pgvector (semantic search over transcripts)
- **Queue**: Redis + Celery (background meeting processing)
- **AI**: Google Gemini 2.0 Flash — audio transcription with speaker diarization, meeting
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
Meeting row created, status = "queued", audio saved to storage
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
| GET | `/api/v1/auth/me` | Authenticated Clerk user sync |
| GET | `/api/v1/users/me` | Current user profile |
| GET | `/api/v1/users/notifications` | User meeting and task activity feed |
| POST | `/api/v1/workspaces` | Create isolated workspace |
| GET | `/api/v1/workspaces` | List active user workspaces |
| POST | `/api/v1/workspaces/{id}/invite` | Invite user by email |
| GET | `/api/v1/workspaces/{id}/members` | List workspace members |
| PATCH | `/api/v1/workspaces/{id}/members/{user_id}` | Change member role |
| POST | `/api/v1/meetings/upload` | Multipart upload, kicks off processing pipeline |
| GET | `/api/v1/meetings?workspace_id=` | List workspace meetings with duration and status |
| GET / DELETE | `/api/v1/meetings/{id}` | Get meeting detail / delete meeting and cascade |
| GET | `/api/v1/meetings/{id}/audio` | Stream meeting audio recording for interactive playback |
| GET | `/api/v1/meetings/{id}/transcript` | Get diarized speaker segments with timestamps |
| GET | `/api/v1/meetings/{id}/summary` | Get executive overview, takeaways, and next steps |
| GET | `/api/v1/meetings/{id}/tasks` | Get meeting-specific action items |
| GET | `/api/v1/meetings/{id}/decisions` | Get consensus decisions |
| GET | `/api/v1/tasks?workspace_id=` | Get all workspace tasks for Kanban board |
| POST | `/api/v1/tasks` | Quick add action item |
| PATCH | `/api/v1/tasks/{id}` | Update task status (todo/doing/done), priority, assignee |
| GET | `/api/v1/search?q=&workspace_id=` | Semantic search across meetings, transcripts, tasks, decisions |
| POST / GET | `/api/v1/meetings/{id}/chat` | Ask grounded AI question / fetch history |

## Architecture Notes

- **Frontend Data Pipeline**: The frontend is 100% wired to the FastAPI backend via SWR with Clerk JWT authentication and automatic cache invalidation.
- **Tenant Isolation**: All queries and mutations are strictly scoped to the active workspace ID.
- **Storage**: Audio files are streamed via `/api/v1/meetings/{id}/audio` with tenant validation.


## Local dev without Docker

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
# run Postgres (with pgvector) and Redis yourself, then:
uvicorn app.main:app --reload
celery -A app.core.celery_app.celery_app worker --loglevel=info   # separate terminal
```
