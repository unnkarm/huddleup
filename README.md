# huddleup

**Turn every meeting into clear decisions, owned actions, and searchable team memory.**

huddleup is an AI meeting workspace for small teams, student clubs, founders, and fast-moving organizations. Upload or record a meeting, and huddleup produces a timestamped transcript, concise summary, extracted decisions, action items, and a workspace-ready chat experience.

Built with a calm, focused interface inspired by modern editorial product design, huddleup is designed to help teams spend less time reconstructing conversations and more time executing them.

## Why huddleup

Meetings create valuable context, but it is easy for decisions and commitments to disappear after the call.

huddleup:

- Captures audio from uploads or in-browser recording
- Identifies speakers and timestamped transcript segments
- Generates summaries, key decisions, and next steps
- Converts discussions into owners and trackable tasks
- Answers questions using the meeting's own transcript
- Keeps work isolated inside team workspaces
- Supports integrations for calendar, chat, and issue-tracking workflows

## Product experience

### Meeting intelligence

Upload audio, automatically process it in the background, and review:

- Speaker-attributed transcripts
- Executive summaries
- Key decisions
- Extracted action items
- Meeting-specific source timestamps

### Team workspace

Organize work in a shared workspace with:

- Meeting history
- Kanban-style task management
- Workspace members and roles
- Global meeting search
- Notification activity
- Workspace-level integrations

### AI meeting chat

Ask natural-language questions such as:

- "What did we decide?"
- "Who owns the launch checklist?"
- "What deadlines were mentioned?"

Answers are grounded in meeting context and include links back to relevant transcript moments.

## Technology

| Area | Technology |
|---|---|
| Frontend | React, TypeScript, Vite |
| Authentication | Clerk |
| API | FastAPI |
| Database | PostgreSQL |
| Semantic search | pgvector |
| Background jobs | Redis and Celery |
| AI processing | Google Gemini |
| Styling | Tailwind CSS |
| Deployment | Docker, Render, and Vercel-ready configuration |

## Repository structure

```text
huddleup/
├── frontend/           React and TypeScript product experience
├── backend/            FastAPI application and background workers
├── docker-compose.yml  Local infrastructure and application stack
├── docs/               Product and architecture documentation
└── README.md
```

## Quick start

### Docker

1. Prepare the backend environment:

```bash
cp backend/.env.example backend/.env
```

2. Configure the required AI, database, authentication, and integration values in `backend/.env`.

3. Start the stack:

```bash
docker compose up --build
```

The local services include:

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8000`
- API documentation: `http://localhost:8000/docs`
- PostgreSQL with pgvector
- Redis
- Celery worker

### Frontend only

```bash
cd frontend
npm install
npm run dev
```

### Backend only

```bash
cd backend
python -m venv .venv

# macOS/Linux
source .venv/bin/activate

# Windows PowerShell
.venv\Scripts\Activate.ps1

pip install -r requirements.txt
uvicorn app.main:app --reload
```

For background processing, start Redis and Celery in separate processes:

```bash
celery -A app.core.celery_app.celery_app worker --loglevel=info
```

## Meeting processing pipeline

```text
Audio upload or live recording
        │
        ▼
Meeting queued for background processing
        │
        ▼
AI transcription with speaker diarization
        │
        ▼
Timestamped transcript segments
        │
        ▼
Summary, decisions, and task extraction
        │
        ▼
Vector embeddings and searchable team memory
        │
        ▼
Workspace updates and notification events
```

## Core API groups

| Resource | Purpose |
|---|---|
| Authentication | Clerk user synchronization and profile access |
| Workspaces | Workspace creation, membership, invitations, and isolation |
| Meetings | Uploads, processing status, audio, transcripts, summaries, and deletion |
| Tasks | Task extraction, Kanban updates, assignment, and priorities |
| Decisions | Meeting decisions and consensus outcomes |
| Search | Semantic search across meeting records and workspace data |
| Chat | Grounded questions answered with meeting context |
| Integrations | Zoom, Google Calendar, Discord, and workspace automation |
| Notifications | User activity and meeting processing updates |

## Environment overview

The backend environment typically includes:

- `GEMINI_API_KEY`
- Clerk authentication credentials
- PostgreSQL database URL
- Redis URL
- Celery configuration
- Audio storage settings
- Integration credentials and encryption keys

Keep secrets out of version control and use environment-specific values in development, staging, and production.

## Security and isolation

huddleup is designed around tenant-aware workspaces:

- Workspace-scoped API queries
- Clerk-backed user authentication
- Protected meeting audio and shared meeting routes
- Role-aware workspace membership
- Encrypted integration credentials
- Independent storage and processing boundaries

## Production considerations

Before a production launch:

- Set explicit storage limits for uploaded media
- Configure retention and meeting deletion policies
- Add provider-specific rate limiting
- Enable monitoring and structured error reporting
- Set up automated database backups
- Review integration consent and OAuth permissions
- Establish availability and processing queues for background jobs

## Documentation

Additional implementation notes are available in:

- `docs/Architecture.md`
- `docs/Design.md`
- `docs/PRD.md`
- `docs/Rules.md`
- `docs/Memory.md`

## License

Add your preferred license here before distributing huddleup publicly.
