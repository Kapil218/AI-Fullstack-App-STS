# STS — Support Ticket System

Monorepo for the AI Capability Exercise: support ticket management with enforced status state machine, JWT auth, and Cursor-driven workflow artifacts.

## Structure

```
├── backend/          # Express + Prisma API
├── frontend/         # Next.js App Router + CSS Modules
├── .cursor/          # Rules, agents, skills, hooks, context
└── tool-specific/
    └── cursor-workflow/
```

## Prerequisites

- Node.js 20+
- Docker Desktop (PostgreSQL)
- npm

## Quick start

### Option A — Docker Compose (recommended)

Requires Docker Desktop running.

```bash
docker compose up -d --build
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| API | http://localhost:5000 |
| Swagger | http://localhost:5000/api-docs |

Stop: `docker compose down`  
Reset DB: `docker compose down -v && docker compose up -d --build`

### Option B — Local dev

#### 1. Database

```bash
docker compose up -d postgres
```

### 2. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run prisma:generate
npx prisma migrate deploy
npm run prisma:seed
npm run dev
```

API: http://localhost:5000  
Swagger: http://localhost:5000/api-docs

### 3. Frontend

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

App: http://localhost:3000

## Seed users

| Email | Role | Password |
|-------|------|----------|
| admin@sts.local | ADMIN | Password123! |
| agent@sts.local | AGENT | Password123! |
| user@sts.local | USER | Password123! |

## Tests

```bash
cd backend && npm test          # unit + HTTP integration (needs DATABASE_URL)
cd frontend && npm test         # unit tests
cd frontend && npm run test:e2e # Playwright (requires app running on :3000/:5000)
```

Install Playwright browsers once: `cd frontend && npx playwright install chromium`

Run E2E against Docker: `docker compose up -d --build` then `cd frontend && npm run test:e2e`

## Cursor workflow

Start every AI session with:

```
@.cursor/context/project-overview.md
@tool-specific/cursor-workflow/spec.md
```

See [tool-specific/cursor-workflow/cursor-rules-or-instructions.md](tool-specific/cursor-workflow/cursor-rules-or-instructions.md).

## Exercise submission

See [.cursor/checklists/submission.md](.cursor/checklists/submission.md).
