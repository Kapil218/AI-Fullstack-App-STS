---
name: STS Fullstack Development
overview: "A phased plan to deliver STS (Support Ticket System) for the AI Capability Exercise: scaffold `backend/` and `frontend/` with modular Express and Next.js patterns, implement Core ticket features with enforced state machine, add JWT auth (Stretch+), and complete lifecycle artifacts alongside the app (~8–12h Core + parallel artifact work)."
todos:
  - id: phase-0-scaffold
    content: Scaffold backend/ (modular Express), frontend/ (Next.js 15 App Router + CSS Modules), docker-compose.yml, CI workflow
    status: completed
  - id: phase-1-db-auth
    content: Prisma schema (User/Ticket/Comment), migration + seed, auth module (JWT httpOnly cookies), FE login + middleware
    status: completed
  - id: phase-2-tickets-sm
    content: Ticket module with ticket-state-machine.ts, CRUD/search/filter endpoints, mandatory Jest transition tests
    status: completed
  - id: phase-3-comments
    content: Comment endpoints with validation and role-based authz
    status: completed
  - id: phase-4-frontend-ui
    content: Ticket list/detail/create pages, search/filter, status UX with 409 error handling, CSS Modules
    status: completed
  - id: phase-5-quality-infra
    content: Expand unit tests, Swagger annotations, green CI, README verification
    status: completed
  - id: phase-6-artifacts
    content: tool-workflow.md, prompt history, reflection, PR description, submission checklist
    status: completed
isProject: false
---

# STS Full-Stack Development Plan

## Current State

**Done (foundation — do not rebuild):**
- [`.cursor/`](.cursor/) — rules, agents, skills, hooks, context, prompts, checklists, templates
- [`tool-specific/cursor-workflow/`](tool-specific/cursor-workflow/) — spec, tasks, acceptance criteria, cursor instructions
- [`README.md`](README.md) — monorepo overview (backend/frontend placeholders)

**Not started:**
- [`backend/`](backend/) — Express + Prisma API
- [`frontend/`](frontend/) — Next.js 15+ App Router + CSS Modules
- Root infra: `docker-compose.yml`, `.github/workflows/ci.yml`
- Part A: `tool-specific/cursor-workflow/tool-workflow.md`
- Part C: populated prompt history, reflection, PR description

## Architecture Target

```mermaid
flowchart TB
  subgraph fe [frontend - Next.js 15]
    Pages["app/(dashboard)/*"]
    MW[middleware.ts]
    Client[lib/api-client.ts]
  end

  subgraph be [backend - Express]
    Routes["/api/v1/*"]
    AuthMW[auth.middleware]
    TicketSvc[ticket.service]
    SM[ticket-state-machine.ts]
    Repo[ticket.repository]
  end

  subgraph db [PostgreSQL]
    Prisma[Prisma Client]
  end

  Pages --> Client
  MW --> Pages
  Client -->|"httpOnly cookies"| Routes
  Routes --> AuthMW --> TicketSvc
  TicketSvc --> SM
  TicketSvc --> Repo --> Prisma --> db
```

## Scope Alignment (Exercise vs Your Decisions)

| Area | Exercise Core | Your scoped plan |
|------|---------------|------------------|
| Auth | Optional (Stretch evidence) | **Included** — JWT httpOnly cookies, ADMIN/AGENT/USER |
| Tests | State-machine tests (valid/invalid transitions) | Jest unit tests; state machine 100% branch coverage |
| UI | Seeded users, no user-mgmt UI | Login + role-based UI |
| Infra | Stretch | Docker Compose + GitHub Actions CI from start |

**Time budget:** ~8–12h focused on the app; artifact work (prompt history, reflection, debugging notes) runs **in parallel** throughout the week — do not sacrifice artifacts for Stretch features.

---

## Phase 0 — Monorepo Scaffold (Est. 2–3h)

**Goal:** Runnable empty shells with lint/test/CI wired.

### Backend (`backend/`)

Establish modular Express structure per [`.cursor/rules/backend.mdc`](.cursor/rules/backend.mdc):

| Component | Location |
|-----------|----------|
| `ApiError`, `ApiResponse`, `asyncHandler` | `src/utils/` |
| `validate`, `error` middlewares | `src/middlewares/` |
| `env`, `logger`, `db.config`, `app.config` | `src/config/` (+ JWT env vars) |
| Feature scaffold script | `bin/create-feature.js` |
| Tooling | `jest.config.cjs`, `eslint.config.mjs` |

Key files to create:
- `backend/src/app.ts` — mount `/api`, Swagger at `/api-docs`
- `backend/src/server.ts` — bootstrap
- `backend/src/routes/v1/index.ts` — versioned aggregator
- `backend/.env.example` — `PORT`, `DATABASE_URL`, `JWT_*`, `CORS_ORIGIN`
- `backend/README.md`

Route pattern: `validate({ body/query/params })` + controller in each module.

### Frontend (`frontend/`)

```text
frontend/src/
  app/
    layout.tsx
    (auth)/login/page.tsx
    (dashboard)/tickets/page.tsx
    (dashboard)/tickets/[id]/page.tsx
    (dashboard)/tickets/new/page.tsx
  components/
  lib/api-client.ts
  middleware.ts
  styles/globals.css
```

- `npx create-next-app@latest` with App Router, TypeScript, **CSS Modules** (no Tailwind)
- `NEXT_PUBLIC_API_URL=http://localhost:5000` in `.env.example`
- `frontend/README.md`

### Root infra

- `docker-compose.yml` — PostgreSQL service (`POSTGRES_DB=sts`)
- `.github/workflows/ci.yml` — lint + build + `npm test` in both packages
- Update root [`README.md`](README.md) with verified setup steps

**Gate:** `docker compose up -d postgres`, `backend` starts on :5000, `frontend` on :3000, CI workflow file present.

---

## Phase 1 — Database, Seed & Auth (Est. 3–4h)

**Goal:** Persisted users with roles; authenticated API access.

### Prisma schema (`backend/prisma/schema.prisma`)

```prisma
enum UserRole { ADMIN AGENT USER }
enum TicketStatus { OPEN IN_PROGRESS RESOLVED CLOSED CANCELLED }
enum TicketPriority { LOW MEDIUM HIGH URGENT }

model User {
  id           String   @id @default(cuid())
  name         String
  email        String   @unique
  passwordHash String
  role         UserRole
  createdAt    DateTime @default(now())
}

model Ticket { /* title, description, priority, status, assignedToId, createdById */ }
model Comment { /* ticketId, message, createdById, createdAt */ }
```

Indexes per [`.cursor/rules/database.mdc`](.cursor/rules/database.mdc): `Ticket.status`, FK columns, `User.email` unique.

### Seed (`backend/prisma/seed.ts`)

- 3 users: admin@sts.local, agent@sts.local, user@sts.local (document dev passwords in README)
- 5–8 sample tickets across statuses + comments on 2 tickets
- Idempotent upserts

### Auth module (`backend/src/modules/auth/`)

Per [`.cursor/context/auth-design.md`](.cursor/context/auth-design.md):

| Endpoint | Behavior |
|----------|----------|
| `POST /api/v1/auth/login` | bcrypt verify → set `access_token` + `refresh_token` httpOnly cookies |
| `POST /api/v1/auth/logout` | clear cookies |
| `POST /api/v1/auth/refresh` | rotate access token |
| `GET /api/v1/auth/me` | return `{ id, name, email, role }` |

Implement `auth.middleware.ts` and `permission.middleware.ts` with role arrays.

**Dependencies to add:** `bcrypt`, `jsonwebtoken`, `cookie-parser`, `@types/*`

### Frontend auth

- `frontend/src/middleware.ts` — protect `(dashboard)` routes
- `frontend/src/lib/api-client.ts` — `credentials: 'include'`
- Login page with error display (401)

**Gate:** Login as agent → `GET /auth/me` returns role; unauthenticated dashboard redirect works.

---

## Phase 2 — Ticket Module & State Machine (Est. 3–4h) — CRITICAL PATH

**Goal:** Core business logic with enforced transitions; this is the exercise's signature judgment piece.

### Module layout

`npm run create:feature -- ticket` then implement per [`.cursor/skills/state-machine-design/SKILL.md`](.cursor/skills/state-machine-design/SKILL.md):

```
backend/src/modules/ticket/services/
  ticket-state-machine.ts   # pure canTransition / assertTransition
  ticket.service.ts         # calls assertTransition before DB update
```

Transition table from [`.cursor/context/ticket-state-machine.md`](.cursor/context/ticket-state-machine.md):

| From | Allowed to |
|------|------------|
| OPEN | IN_PROGRESS, CANCELLED |
| IN_PROGRESS | RESOLVED, CANCELLED |
| RESOLVED | CLOSED |
| CLOSED, CANCELLED | (none) |

### API endpoints ([`.cursor/context/api-design.md`](.cursor/context/api-design.md))

| Endpoint | Notes |
|----------|-------|
| `GET /api/v1/tickets?search=&status=` | Keyword search on title/description; status filter |
| `POST /api/v1/tickets` | Zod: title, description, priority required |
| `GET /api/v1/tickets/:id` | Include comments; USER sees own only |
| `PATCH /api/v1/tickets/:id` | AGENT/ADMIN: title, description, priority, assignee |
| `PATCH /api/v1/tickets/:id/status` | State machine only; invalid → **409 Conflict** |

### Authorization rules

- **USER:** create ticket, list/view own tickets, comment on own tickets
- **AGENT/ADMIN:** all tickets, update fields, status transitions, reassign

### Tests (mandatory before UI wiring)

File: `backend/src/modules/ticket/services/ticket-state-machine.test.ts`

- `it.each` for all 5 allowed transitions → success
- Representative invalid transitions (OPEN→RESOLVED, CLOSED→OPEN, etc.) → throws/rejects with 409 semantics
- Service tests with mocked repository for `updateStatus`

**Gate:** All state-machine tests green; manual curl/Postman proves 409 on invalid transition.

---

## Phase 3 — Comments Module (Est. 1–2h)

**Goal:** Threaded discussion on tickets.

- `backend/src/modules/comment/` (or nested under ticket module)
- `GET /api/v1/tickets/:id/comments`
- `POST /api/v1/tickets/:id/comments` — `{ message }` required, Zod validated
- Authz: USER can comment on own tickets; AGENT/ADMIN on any

**Gate:** Comment persists across API restart; appears on detail fetch.

---

## Phase 4 — Frontend UI (Est. 4–5h)

**Goal:** All Core acceptance criteria reachable from browser.

### Pages (CSS Modules per [`.cursor/rules/frontend.mdc`](.cursor/rules/frontend.mdc))

| Route | Features |
|-------|----------|
| `/login` | Email/password form, API error display |
| `/tickets` | List, keyword search input, status filter dropdown |
| `/tickets/new` | Create form with validation errors |
| `/tickets/[id]` | Detail, edit fields, status control, comment list + add form |

### State machine UX (critical)

- Derive allowed next statuses from shared constant or dedicated API field
- Show only valid transition buttons/dropdown options
- On 409: show banner/toast — **do not** optimistically update UI
- Disable actions for USER role where API returns 403

### Error states

| Status | UI behavior |
|--------|-------------|
| 400 | Field-level validation messages |
| 401 | Redirect to login |
| 403 | Permission denied message |
| 404 | Not found page |
| 409 | State transition error (prominent) |

**Gate:** Walk through [acceptance-criteria.md](tool-specific/cursor-workflow/acceptance-criteria.md) manually as USER and AGENT.

---

## Phase 5 — Quality, Infra & Stretch (Est. 2–3h)

### Tests

- Backend: expand service/validator unit tests as needed
- Frontend: optional RTL tests for status button disabled states
- CI runs `npm test` in both packages

### Swagger (Stretch evidence)

- Annotate routes with OpenAPI JSDoc comments
- Mount at `/api-docs` (already in app.ts plan)

### Docker + CI

- `docker-compose.yml` — postgres service (required); optional api/web services for Stretch
- `.github/workflows/ci.yml` — postgres service container, migrate, test

**Gate:** CI green on feature branch; [`.cursor/checklists/implementation.md`](.cursor/checklists/implementation.md) complete.

---

## Phase 6 — Exercise Artifacts (Parallel + Final, Est. 4–6h total across week)

Artifacts are **20%+ of exercise value** — log as you go, finalize before submission.

### Part A — AI Workflow Foundation

Create [`tool-specific/cursor-workflow/tool-workflow.md`](tool-specific/cursor-workflow/tool-workflow.md) covering:
- Primary tool: Cursor
- Context: `@.cursor/context/*`, rules, agents
- Lifecycle: requirements → implement → test → debug → review
- What you avoid sharing (secrets, prod data)
- Reuse plan for real projects

### Part B traceability

Keep [`tool-specific/cursor-workflow/tasks.md`](tool-specific/cursor-workflow/tasks.md) checkboxes in sync with commits.

### Part C — Submission

| Artifact | Location |
|----------|----------|
| Prompt history | [`.cursor/templates/prompt-history.md`](.cursor/templates/prompt-history.md) |
| Reflection | `tool-specific/cursor-workflow/reflection.md` |
| PR description | [`.cursor/templates/pr-description.md`](.cursor/templates/pr-description.md) |
| Design notes | Already in `.cursor/context/` |
| Debugging evidence | Commit messages + prompt history entries |

Use [`.cursor/checklists/submission.md`](.cursor/checklists/submission.md) before sharing repo link.

---

## Recommended Work Order & Time Split

```mermaid
gantt
  title STS One-Week Plan
  dateFormat YYYY-MM-DD
  section Foundation
    Phase0_Scaffold           :p0, 2026-07-02, 1d
    Phase1_DB_Auth            :p1, after p0, 1d
  section Core
    Phase2_StateMachine       :p2, after p1, 1d
    Phase3_Comments           :p3, after p2, 0.5d
    Phase4_Frontend           :p4, after p2, 1.5d
  section Finish
    Phase5_Quality_CI         :p5, after p4, 0.5d
    Phase6_Artifacts          :p6, 2026-07-02, 5d
```

| Day focus | App work | Artifact work |
|-----------|----------|---------------|
| 1 | Phase 0 + Phase 1 start | Log prompts in prompt-history; draft tool-workflow.md outline |
| 2 | Phase 1 finish + Phase 2 (state machine + tests first) | Update tasks.md; note AI corrections |
| 3 | Phase 3 + Phase 4 list/detail | Screenshot-worthy debugging notes if issues |
| 4 | Phase 4 forms + status UX + errors | Self-review via reviewer agent checklist |
| 5 | Phase 5 CI + README verification | Reflection + PR description + submission checklist |

---

## Core Acceptance Criteria Mapping

| Criterion | Delivered in |
|-----------|--------------|
| Create ticket via UI | Phase 4 `/tickets/new` |
| List tickets from DB | Phase 4 `/tickets` |
| Ticket detail view | Phase 4 `/tickets/[id]` |
| Update fields + reassign | Phase 2 PATCH + Phase 4 edit form |
| Add comments | Phase 3 + Phase 4 |
| Valid transitions only | Phase 2 state machine + Phase 4 UX |
| Search + status filter | Phase 2 GET query + Phase 4 |
| Data survives restart | Phase 1 PostgreSQL |
| Backend validation | Phase 2 Zod validators |
| No secrets in repo | `.env.example` only |
| State-machine tests pass | Phase 2 tests + Phase 5 CI |

---

## Stretch (Optional — after Core + artifacts complete)

- User CRUD UI + admin routes
- Pagination, priority/assignee filters, sorting
- Additional edge-case tests
- Full Docker stack (api + web containers)
- E2E with Playwright

---

## Risk Register

| Risk | Mitigation |
|------|------------|
| Auth scope creep eats Core time | Implement minimal login/logout/me first; defer refresh rotation if tight |
| State machine duplicated in FE/BE | Single transition map in backend; FE mirrors via shared types or API `allowedTransitions` |
| Exercise asks "integration tests" vs unit-only plan | Service-level tests proving full transition path; document in tool-workflow.md |
| README drift | Run fresh clone setup before submission |
| AI copy-paste without ownership | Log corrections in prompt-history; reference fix commits in reflection |

---

## Cursor Session Starter (use every implementation session)

```
@.cursor/context/project-overview.md
@tool-specific/cursor-workflow/spec.md
@.cursor/context/ticket-state-machine.md
@.cursor/rules/backend.mdc   (or frontend.mdc)
@.cursor/prompts/implement-feature.md
```

For state machine work, add `@.cursor/skills/state-machine-design`.
