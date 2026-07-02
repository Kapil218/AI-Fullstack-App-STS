# Session Reflection — STS Implementation

## Wins

- **I created the `.cursor/` config first** (rules, agents, skills, hooks, context) — that gave consistent patterns across backend and frontend in every later session
- State machine as pure module (`ticket-state-machine.ts`) made testing straightforward — unit + HTTP integration tests all green
- Modular Express architecture accelerated backend scaffold
- Stretch gap closure added user CRUD, pagination, filters, and Playwright E2E in one focused session

## Corrections Made

- **Route imports**: AI-generated `routes/v1/index.ts` used wrong relative path — caught by `tsc` build
- **Jest ESM**: Default Jest config failed on `import` in `.test.ts` files — fixed with ts-jest ESM preset
- **Frontend types**: `api.me()` returned `role: string` — narrowed to `UserRole` for strict TypeScript
- **Integration test**: Initially marked OPEN → CANCELLED as invalid — corrected after test failure (valid transition)

## Context Improvements

- Added `ALLOWED_TRANSITIONS` to frontend types mirroring backend state machine
- CI workflow runs `prisma migrate deploy` with committed migration for reproducible setup
- Expanded prompt history with lifecycle entries (analysis, state machine, debugging, gap closure)

## Trade-offs

- **Auth in Core**: Exercise lists auth as Stretch; included for stronger RBAC demonstration
- **E2E tests**: Require running stack (`docker compose up` or local dev) — not wired into CI to avoid flaky service startup
- **Integration tests**: Use real PostgreSQL (skip when `DATABASE_URL` unset) — matches CI and Docker local setup

## Verification

- [x] `cd backend && npm test` — 25 tests pass (unit + HTTP integration)
- [x] `cd frontend && npm test` — transition map tests pass
- [x] `cd backend && npm run build` and `cd frontend && npm run build` — clean
- [x] Acceptance criteria and submission checklists ticked
- [ ] E2E: run `docker compose up -d --build` then `cd frontend && npx playwright install chromium && npm run test:e2e`

## Next Steps

- Run Playwright E2E against Docker stack before final submission
- Share prompt history commit references in participation form answers
- Optional: add E2E job to CI with docker-compose service startup
