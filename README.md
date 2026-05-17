# BugBoard Pro v2 — Learning Starter Kit

A production-style full-stack bug tracker sample app built with:

- **Frontend:** Next.js + TypeScript + Tailwind CSS
- **Backend:** FastAPI + SQLAlchemy + PostgreSQL-style models
- **Cache/Realtime:** Redis-ready + WebSocket sample
- **DevOps:** Docker Compose, Nginx, GitHub Actions/GitLab CI style examples
- **Learning Features:** Auth, RBAC, dashboard, bug CRUD, comments, audit logs, search, PWA, dark mode, i18n, AI assistant stub

> This is intentionally a **sample learning scaffold**: essential modern SaaS patterns are included without making the project too difficult to understand.

## Quick Start

### 1. Backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\\Scripts\\activate
pip install -r requirements.txt
cp ../.env.example .env
uvicorn app.main:app --reload --port 8000
```

Open API docs: <http://localhost:8000/docs>

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```

Open app: <http://localhost:3000>

### Demo Login
Use any email/password in the frontend demo form. Backend includes simple learning JWT routes.


## Beginner Notes

- Frontend package versions are pinned so Tailwind CSS v3 setup works easily.
- Backend uses SQLite by default for quick learning; PostgreSQL config is already shown in `.env.example`.
- Auth is a learning-mode JWT sample. Replace it with real database password verification before production.

## Included Features

### Frontend
- Responsive mobile-first layout
- Dark/light mode
- Dashboard cards
- Bug kanban-style board
- Search/filter UI
- Toast notifications
- Keyboard shortcut `/` to focus search
- Loading skeletons
- PWA manifest + service worker
- i18n sample: English/Tamil labels file
- Reusable components

### Backend
- REST API v1 structure
- Auth routes with JWT learning sample
- RBAC dependency pattern
- Bug CRUD
- Comments
- Audit logs
- Full-text-like search endpoint
- WebSocket notifications
- Background task example
- Rate limiting middleware sample
- Health check
- Service layer pattern

### Database
- SQLAlchemy models
- Soft delete fields
- Audit log table
- Migration folder placeholder
- PostgreSQL-ready config

### DevOps
- Dockerfiles
- Dev/prod Docker Compose
- Nginx reverse proxy sample
- CI pipeline examples
- Setup/deployment docs

## Folder Structure

```text
bugboard-pro-v2/
├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   ├── types/
│   └── Dockerfile
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── db/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   ├── alembic/
│   ├── requirements.txt
│   └── Dockerfile
├── docker/nginx/
├── docs/
├── docker-compose.dev.yml
├── docker-compose.prod.yml
├── .env.example
└── README.md
```

## Learning Roadmap

1. Run backend and understand `/docs`.
2. Study backend `models -> schemas -> services -> api` flow.
3. Run frontend and study `app -> components -> lib` flow.
4. Add one new field to bug model.
5. Add one new API endpoint.
6. Add one new dashboard widget.
7. Connect real PostgreSQL.
8. Add real auth provider or passkeys.
9. Add AI using your preferred API key.
10. Deploy frontend to Vercel and backend to a cloud VM/container.
