# Prompt History — STS

Log significant AI prompts and outcomes for exercise submission.

## Template (per entry)

```markdown
### [YYYY-MM-DD] — [Topic]

**Goal:**
...

**Context provided:**
- @files or rules referenced

**Prompt:**
> ...

**Outcome:**
- What was produced
- What was accepted vs corrected

**Lesson:**
...
```

---

## Entries

> **Full timeline:** See [session-journey.md](../../tool-specific/cursor-workflow/session-journey.md) for the complete chronicle (`.cursor` setup → planning Q&A → plan execution → Docker).

### 2026-07-02 — Session 0: Planning Q&A before `.cursor` scaffold

**Goal:** **I defined** STS scope and `.cursor/` requirements via step-by-step questions before any files were created

**Context provided:**
- Exercise participant guide (Support Ticket Management System)
- My decisions on what the `.cursor/` config must include

**Prompts (agent asked, I answered):**
1. App identity → STS exercise, monorepo `backend/` + `frontend/`
2. Next.js 15 App Router, CSS Modules, auth from start
3. PostgreSQL + Prisma, JWT httpOnly cookies, roles admin/agent/user
4. Full `.cursor/` suite, Jest unit tests, Docker + CI
5. Product name STS → proceed to scaffold

**Outcome:**
- Decisions locked before file generation — **my config spec**, not AI defaults
- See `session-journey.md` Phase 1 for full Q&A tables

**Lesson:**
Structured Q&A keeps ownership of the `.cursor/` setup with the developer.

### 2026-07-02 — Session 1: `.cursor` foundation (developer-authored config)

**Goal:** Scaffold the `.cursor/` structure I specified in Session 0

**Context provided:**
- My answers from planning Q&A (full suite, stack constraints, exercise docs)

**Prompt:**
> Build `.cursor` folders (agents, hooks, rules, skills, etc.) for a new fullstack app… Ask questions step by step.

**Outcome:**
- 48+ files under `.cursor/` + `tool-specific/cursor-workflow/` — **created under my direction**
- Rules, agents, skills, hooks, context, prompts, checklists, templates
- Reused in every later session via `@` mentions

**Lesson:**
Creating `.cursor/` first — from your own requirements — makes later implementation sessions faster and more consistent.

### 2026-07-02 — Session 2: Development plan (Plan mode)

**Goal:** Detailed phased plan from exercise guide — no code yet

**Context provided:**
- Existing `.cursor/` artifacts
- Exercise Core vs Stretch requirements

**Prompt:**
> Create a detailed development plan for this full-stack application

**Outcome:**
- `.cursor/plans/sts_fullstack_development_27faa510.plan.md`
- 6 phases with gates, acceptance criteria mapping, risk register

**Lesson:**
Plan mode separates design from implementation; user approved plan before agent mode.

### 2026-07-02 — Session 3: Full-stack implementation

**Goal:** Implement STS plan (backend, frontend, CI, artifacts)

**Context provided:**
- `@.cursor/plans/sts_fullstack_development_27faa510.plan.md`
- `@.cursor/context/ticket-state-machine.md`

**Prompt:**
> Implement the plan as specified. Do not edit the plan file. Complete all todos.

**Outcome:**
- Scaffolded `backend/` and `frontend/` monorepo
- Implemented auth, tickets, comments, state machine with unit tests
- Created tool-workflow.md and reflection.md

**Lesson:**
Run `npm run build` after each module — caught wrong import path in `routes/v1/index.ts` early.

### 2026-07-02 — Session 4: Docker Compose full stack

**Goal:** Run entire app via `docker compose up`

**Context provided:**
- Existing `docker-compose.yml` (postgres only)
- Running backend/frontend locally

**Prompt:**
> Run it via docker compose file

**Outcome:**
- Added `backend/Dockerfile`, `frontend/Dockerfile`, full compose stack
- Fixed Prisma seed pg adapter for container startup

**Lesson:**
Server-side Next.js middleware needs `INTERNAL_API_URL` distinct from browser `NEXT_PUBLIC_API_URL`.

### 2026-07-02 — Requirement analysis (Part A)

**Goal:** Break down Core vs Stretch scope before coding

**Context provided:**
- `@.cursor/prompts/analyze-requirements.md`
- `@tool-specific/cursor-workflow/spec.md`

**Prompt:**
> Analyze STS requirements: entities, state machine, auth as Stretch, acceptance criteria.

**Outcome:**
- Documented entities and transitions in `spec.md` and `api-design.md`
- Flagged state machine as highest-risk Core item

**Lesson:**
Writing acceptance criteria before implementation prevents scope drift.

### 2026-07-02 — State machine module

**Goal:** Pure state machine with testable transitions

**Context provided:**
- `@.cursor/context/ticket-state-machine.md`
- `@.cursor/skills/state-machine-design/SKILL.md`

**Prompt:**
> Implement ticket-state-machine.ts with canTransition, assertTransition (409), getAllowedTransitions.

**Outcome:**
- Pure module in `ticket-state-machine.ts`
- 15 unit tests with `it.each` for all valid/invalid pairs

**Lesson:**
Keeping state logic out of the service layer made both unit and integration tests straightforward.

### 2026-07-02 — Jest ESM debugging

**Goal:** Fix test runner failures on `"type": "module"` backend

**Context provided:**
- Failing `npm test` output (SyntaxError on import)

**Prompt:**
> Fix Jest for ESM TypeScript backend.

**Outcome:**
- Updated `jest.config.cjs` with ts-jest ESM preset
- Added `--experimental-vm-modules` to test script

**Lesson:**
Always verify test command in CI matches local Node ESM requirements.

### 2026-07-02 — Frontend auth + ticket UI

**Goal:** Login, list, detail, create pages with error handling

**Context provided:**
- `@.cursor/rules/frontend.mdc`
- `@.cursor/context/api-design.md`

**Prompt:**
> Build Next.js App Router pages with CSS Modules; handle 409 on invalid status change.

**Outcome:**
- Login with middleware redirect
- Detail page shows `conflictError` on 409
- Status buttons limited to `allowedTransitions`

**Lesson:**
Mirror backend transition map in frontend types to keep UI in sync.

### 2026-07-02 — Gap closure: integration tests + Stretch

**Goal:** Close exercise gaps: HTTP integration tests, user CRUD, pagination, filters, E2E

**Context provided:**
- Prior audit of missing exercise items
- `@tool-specific/cursor-workflow/acceptance-criteria.md`

**Prompt:**
> Close these gaps: integration tests, prompt history, user CRUD UI, pagination, filters, E2E, checklists.

**Outcome:**
- Added `ticket-status.integration.test.ts` (supertest + real DB)
- User module + `/users` admin UI
- Ticket list pagination, priority/assignee filters
- Playwright E2E specs in `frontend/e2e/`
- Updated acceptance criteria and submission checklists

**Lesson:**
Exercise feedback weights lifecycle artifacts as much as code — closing doc gaps matters for submission quality.

### 2026-07-02 — Code review (self-review)

**Goal:** Verify Core acceptance criteria before submission

**Context provided:**
- `@.cursor/checklists/review.md`
- `@.cursor/checklists/submission.md`

**Outcome:**
- Confirmed state machine 409 behavior end-to-end
- Verified no secrets in diff; `.env.example` only

**Lesson:**
Checklist-driven review catches unchecked boxes faster than ad-hoc scanning.
