# Tasks — STS

Track progress. Core first; Stretch when Core + artifacts complete.

## Phase 0 — Scaffold

- [x] Create `backend/` (Express, Prisma, tooling)
- [x] Create `frontend/` (Next.js 15 App Router, CSS Modules)
- [x] Root `README.md`, `docker-compose.yml`, `.github/workflows/ci.yml`
- [x] `.env.example` files (no secrets)

## Phase 1 — Database & Auth

- [x] Prisma schema: User, Ticket, Comment
- [x] Migration + seed (3 roles, sample tickets)
- [x] Auth module: login, logout, refresh, me
- [x] httpOnly cookie issuance
- [x] `auth.middleware` + `permission.middleware`
- [x] Frontend: login page, middleware.ts, api-client

## Phase 2 — Ticket Core

- [x] Ticket module (modular Express structure)
- [x] `ticket-state-machine.ts` + unit tests (**mandatory**)
- [x] CRUD endpoints + search/status filter
- [x] Status endpoint with 409 on invalid
- [x] Comment endpoints

## Phase 3 — Comments

- [x] Comment endpoints with validation and role-based authz

## Phase 4 — Frontend UI

- [x] Ticket list (search + status filter)
- [x] Ticket detail + comments
- [x] Create / edit ticket forms
- [x] Status change UI (only valid next states)
- [x] Error states (400, 409, 401, 403)

## Phase 5 — Quality & Infra

- [x] Jest unit tests (backend + frontend)
- [x] ESLint + Prettier (both packages)
- [x] CI pipeline configured
- [x] Swagger annotations on routes

## Phase 6 — Exercise Artifacts

- [x] `templates/prompt-history.md` populated
- [x] Reflection document
- [x] PR description
- [x] `tool-specific/cursor-workflow/tool-workflow.md`
- [x] Submission checklist ready for review

## Stretch (Optional)

- [x] User management UI (`/users`, admin only)
- [x] Pagination + priority/assignee filters on ticket list
- [x] HTTP integration tests (supertest)
- [x] Playwright E2E tests (`frontend/e2e/`)
