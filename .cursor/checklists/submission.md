# Exercise Submission Checklist

Complete before sharing repository for AI Capability Exercise feedback.

## Application (Core)

- [x] Frontend application runs (`frontend/`)
- [x] Backend API runs (`backend/`)
- [x] PostgreSQL persistence — data survives restart
- [x] Migration/seed scripts provided
- [x] Create, list, view, update tickets
- [x] Add comments
- [x] Status changes via state machine only
- [x] Keyword search + status filter
- [x] Auth: login/logout with JWT httpOnly cookies
- [x] Role-based access (admin, agent, user)
- [x] Backend validation + meaningful UI error states
- [x] No secrets in repo

## Tests

- [x] Jest unit + HTTP integration tests — state machine integration tests pass
- [x] `npm test` documented in README
- [x] Playwright E2E tests (`cd frontend && npm run test:e2e`)

## AI Workflow Artifacts

- [x] `tool-specific/cursor-workflow/project-context.md`
- [x] `tool-specific/cursor-workflow/spec.md`
- [x] `tool-specific/cursor-workflow/tasks.md`
- [x] `tool-specific/cursor-workflow/acceptance-criteria.md`
- [x] `tool-specific/cursor-workflow/cursor-rules-or-instructions.md`
- [x] Prompt history (committed — `.cursor/templates/prompt-history.md`)
- [x] Reflection document
- [x] PR description

## Infrastructure (Stretch)

- [x] `docker-compose.yml`
- [x] `.github/workflows/ci.yml`
- [x] Swagger at `/api-docs`
- [x] User CRUD UI at `/users` (admin)
- [x] Pagination + priority/assignee filters on ticket list

## README

- [x] Root README with monorepo setup
- [x] Backend README
- [x] Frontend README
- [x] Env vars documented in `.env.example`
