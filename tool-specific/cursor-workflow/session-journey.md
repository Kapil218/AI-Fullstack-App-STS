# STS Project Journey — AI-Assisted Development Chronicle

This document is the **narrative timeline** of how STS (Support Ticket System) was built with Cursor. Use it alongside:

| Artifact | Purpose |
|----------|---------|
| [tool-workflow.md](./tool-workflow.md) | Part A — how you use AI across the lifecycle |
| [prompt-history.md](../../.cursor/templates/prompt-history.md) | Per-prompt log with outcomes and lessons |
| [reflection.md](./reflection.md) | Honest wins, corrections, trade-offs |
| [sts_fullstack_development plan](../../.cursor/plans/sts_fullstack_development_27faa510.plan.md) | Frozen implementation plan |
| [tasks.md](./tasks.md) | Checkbox traceability to commits |

---

## Executive summary

| Phase | What happened | Time focus |
|-------|---------------|------------|
| 1 | **I created** the `.cursor/` config (rules, agents, skills, hooks, context) — specified requirements to Cursor step by step | AI workflow foundation (~20%) |
| 2 | Step-by-step planning Q&A → detailed development plan | Requirements + design |
| 3 | Executed plan: backend, frontend, tests, CI | Core app (~60%) |
| 4 | Docker Compose full stack + seed fix | Infra + verification |
| 5 | Gap closure, checklists, submission artifacts | Lifecycle evidence (~20%) |

**Primary tool:** Cursor  
**Project:** Support Ticket Management System (AI Capability Exercise)  
**Stack:** Express + Prisma + PostgreSQL · Next.js App Router + CSS Modules · JWT httpOnly cookies

---

## Phase 1 — `.cursor` foundation (Session 1)

### Who owns the `.cursor/` setup?

**I (the developer) created the `.cursor/` configuration.** Cursor did not invent this structure on its own — I defined what I needed, answered planning questions to lock decisions, and directed the agent to scaffold the files. The `.cursor/` folder is **my persistent project context**: rules, agents, skills, hooks, context docs, prompts, checklists, and templates that I attach in every later session.

In practice:
- I specified the **full suite** (rules, agents, skills, hooks, context, prompts, checklists, templates)
- I chose the stack constraints (modular Express backend, Next.js App Router, CSS Modules, JWT auth, Jest, Docker + CI)
- I approved each batch of files before moving to the application build
- I reuse these configs by `@`-mentioning paths like `@.cursor/context/project-overview.md` in subsequent chats

This matches the exercise expectation: **reusable, persistent project context** enforced through your tool of choice.

### User prompt (opening)

> Build `.cursor` folders (agents, hooks, rules, skills, etc.) for a new fullstack app. Follow modular Express coding style for backend and Next.js latest for frontend. Ask questions step by step.

### Approach

Instead of jumping to code, **I worked with Cursor step by step**: the agent asked structured questions (`AskQuestion`), I provided answers that reflected my requirements, and only then were the `.cursor/` files generated from those decisions. This kept ownership of the config with me — Cursor helped draft and scaffold; I chose scope and standards.

### Step-by-step questions & your answers

#### Step 1 — Application identity & layout

| Question | Your answer |
|----------|-------------|
| What is the application? | **Support Ticket Management System** (AI Capability Exercise) |
| Repo layout? | **Monorepo**: new `backend/` + `frontend/` with shared `.cursor/` |

#### Step 2 — Frontend stack & auth scope

| Question | Your answer |
|----------|-------------|
| Next.js setup? | **Next.js 15+ App Router** |
| UI / styling? | **CSS Modules** (no Tailwind) |
| Authentication? | **Include auth from the start** (JWT, protected routes) |

#### Step 3 — Database & authentication design

| Question | Your answer |
|----------|-------------|
| Database? | **PostgreSQL + Prisma** |
| Auth mechanism? | **JWT with httpOnly cookies** (access + refresh) |
| Roles? | **admin, agent, user** |

#### Step 4 — `.cursor` depth & tooling

| Question | Your answer |
|----------|-------------|
| How comprehensive should `.cursor/` be? | **Full suite** (rules, agents, skills, hooks, context, prompts, checklists, templates) |
| Testing stack? | **Jest unit tests only** |
| Stretch infra? | **Docker + GitHub Actions CI** from the start |

#### Step 5 — Naming & go-ahead

| Question | Your answer |
|----------|-------------|
| Folder names? | New `backend/` + `frontend/` |
| Product name? | **STS** — Support Ticket System |
| Proceed? | **Yes — create full `.cursor/` now** |

### What I created (48+ files)

The following structure was **authored under my direction** and lives in the repo as the single source of truth for AI sessions on this project:

```mermaid
flowchart TB
  subgraph cursor [".cursor/"]
    rules["rules/ — 10 .mdc files"]
    agents["agents/ — 10 role agents"]
    skills["skills/ — 8 SKILL.md workflows"]
    hooks["hooks/ — scan-secrets, remind-state-machine"]
    context["context/ — architecture, API, state machine, auth"]
    prompts["prompts/ — analyze, implement, test, debug, review"]
    checklists["checklists/ — implementation, review, submission"]
    templates["templates/ — spec, PR, prompt-history"]
  end

  subgraph exercise ["tool-specific/cursor-workflow/"]
    pc[project-context.md]
    spec[spec.md]
    tasks[tasks.md]
    ac[acceptance-criteria.md]
    cri[cursor-rules-or-instructions.md]
  end

  cursor --> exercise
```

#### Rules (`.cursor/rules/`)

| File | Purpose |
|------|---------|
| `global.mdc` | Security, git, quality gates (always on) |
| `ai-workflow.mdc` | Engineering pipeline + exercise artifacts |
| `backend.mdc` | Modular Express backend patterns |
| `frontend.mdc` | Next.js 15 + CSS Modules |
| `api.mdc` | REST conventions, 409 for invalid transitions |
| `database.mdc` | Prisma schema standards |
| `auth.mdc` | JWT cookies, RBAC |
| `testing.mdc` | Jest unit tests, mandatory state-machine coverage |
| `documentation.mdc` | README and doc standards |
| `docker-ci.mdc` | Docker Compose + GitHub Actions |

#### Agents (`.cursor/agents/`)

`architect` · `backend-engineer` · `frontend-engineer` · `fullstack-engineer` · `database-engineer` · `qa-engineer` · `debugger` · `reviewer` · `project-manager` · `documentation-engineer`

#### Skills (`.cursor/skills/`)

`feature-development` · `code-review` · `debugging` · `documentation` · `project-planning` · `requirement-analysis` · `state-machine-design` · `integration-testing`

#### Hooks (`.cursor/hooks.json`)

- **scan-secrets** — warns if prompt may contain secrets
- **remind-state-machine** — nudges test coverage when ticket module is edited

#### Exercise docs (Cursor tool-specific requirement)

- `project-context.md` · `spec.md` · `tasks.md` · `acceptance-criteria.md` · `cursor-rules-or-instructions.md`

---

## Phase 2 — Development plan (Session 2)

### User prompt

> Create a detailed development plan for this full-stack application (exercise participant guide attached).

### Approach

Agent entered **Plan mode**: researched existing `.cursor/` artifacts and backend conventions, then produced a phased plan **without editing code**.

### Plan structure (6 phases)

| Phase | Scope | Estimate |
|-------|--------|----------|
| 0 | Monorepo scaffold (`backend/`, `frontend/`, docker-compose, CI) | 2–3h |
| 1 | Prisma schema, seed, JWT auth, FE login | 3–4h |
| 2 | Ticket module + **state machine** (critical path) | 3–4h |
| 3 | Comments module | 1–2h |
| 4 | Frontend UI (list, detail, create, search/filter, 409 UX) | 4–5h |
| 5 | Quality, Swagger, CI green | 2–3h |
| 6 | Exercise artifacts (tool-workflow, reflection, prompt history) | parallel |

### Key plan decisions captured

- **State machine** as signature Core judgment piece — centralized in `ticket-state-machine.ts`, 409 on invalid transitions
- **Auth included** despite exercise listing it as Stretch (documented as trade-off in reflection)
- **Traceability**: `spec.md` → `tasks.md` → implementation → `acceptance-criteria.md` → tests

### Plan output location

[`.cursor/plans/sts_fullstack_development_27faa510.plan.md`](../../.cursor/plans/sts_fullstack_development_27faa510.plan.md)

---

## Phase 3 — Plan execution (Session 3)

### User prompt

> Implement the plan as specified. Do NOT edit the plan file. Complete all todos.

### Todos completed (in order)

1. **phase-0-scaffold** — `backend/`, `frontend/` (create-next-app), `docker-compose.yml`, `.github/workflows/ci.yml`
2. **phase-1-db-auth** — Prisma User/Ticket/Comment, seed, auth module, FE middleware + login
3. **phase-2-tickets-sm** — Ticket CRUD, search/filter, state machine, 18+ unit tests
4. **phase-3-comments** — Comment endpoints on tickets
5. **phase-4-frontend-ui** — `/login`, `/tickets`, `/tickets/new`, `/tickets/[id]` with CSS Modules
6. **phase-5-quality-infra** — Lint, build, Swagger annotations, CI workflow
7. **phase-6-artifacts** — `tool-workflow.md`, `reflection.md`, prompt history, PR template

### Corrections during implementation (ownership evidence)

| Issue | How caught | Fix |
|-------|------------|-----|
| Wrong import path in `routes/v1/index.ts` | `npm run build` / `tsc` | `../modules` → `../../modules` |
| Jest ESM `import` SyntaxError | `npm test` failure | ts-jest ESM preset + `--experimental-vm-modules` |
| `api.me()` role typed as `string` | `next build` TypeScript | Typed as `User` / `UserRole` |
| Prisma seed crash in Docker | `docker logs sts-backend` | Seed uses `PrismaPg` adapter like `db.config.ts` |

### Test results at end of execution

| Package | Tests |
|---------|-------|
| Backend | 18+ unit tests (state machine + service mocks) |
| Frontend | 2 unit tests (`ALLOWED_TRANSITIONS` map) |
| Builds | `tsc` + `next build` clean |

---

## Phase 4 — Docker Compose (Session 4)

### User prompt

> Run it via docker compose file.

### What was added

| File | Role |
|------|------|
| `backend/Dockerfile` | Build API image, Prisma generate, `tsc` |
| `backend/docker-entrypoint.mjs` | `migrate deploy` → `seed` → `start` |
| `frontend/Dockerfile` | Next.js standalone production image |
| `docker-compose.yml` | `postgres` + `backend` + `frontend` |

### Docker-specific fix

- Frontend `middleware.ts` uses `INTERNAL_API_URL=http://backend:5000` inside containers; browser still uses `NEXT_PUBLIC_API_URL=http://localhost:5000`
- Seed script updated for Prisma 7 pg adapter (fixed crash-loop on first `docker compose up`)

### Run commands

```bash
docker compose up -d --build
```

| URL | Service |
|-----|---------|
| http://localhost:3000 | Frontend |
| http://localhost:5000 | API |
| http://localhost:5000/api-docs | Swagger |

**Seed login:** `agent@sts.local` / `Password123!`

---

## Phase 5 — Gap closure & submission prep (follow-up sessions)

Additional work documented in [prompt-history.md](../../.cursor/templates/prompt-history.md):

- HTTP integration tests (`ticket-status.integration.test.ts`)
- Stretch: user CRUD, pagination, priority/assignee filters
- Playwright E2E specs
- Acceptance criteria and submission checklists updated

---

## Session chat history map (for participation form)

When the form asks *"point to specific places in your repository"*, use this map:

| Session topic | What to cite |
|---------------|--------------|
| AI workflow setup | `.cursor/` folder (**created by me** — rules, agents, skills, hooks), `tool-specific/cursor-workflow/cursor-rules-or-instructions.md` |
| Planning Q&A decisions | This file — **Phase 1** tables; plan at `.cursor/plans/sts_fullstack_development_27faa510.plan.md` |
| Requirement analysis | `tool-specific/cursor-workflow/spec.md`, `.cursor/context/ticket-state-machine.md` |
| State machine judgment | `backend/src/modules/ticket/services/ticket-state-machine.ts` + `.test.ts` |
| AI mistake + correction | `prompt-history.md` entries (Jest ESM, route imports, Docker seed) |
| Testing approach | `.cursor/rules/testing.mdc`, `npm test` in both packages |
| Debugging | `prompt-history.md` — Jest ESM, Docker seed adapter |
| Reflection | `tool-specific/cursor-workflow/reflection.md` |
| Full stack runnable | Root `README.md`, `docker compose up -d --build` |

---

## Suggested answers for participation form (draft)

### How did you use AI across the lifecycle?

I used Cursor in **five distinct sessions**: (1) **I created the `.cursor/` config** — specified rules, agents, skills, hooks, and exercise docs via step-by-step Q&A; (2) plan mode to produce a phased development plan from the exercise guide; (3) agent mode to implement backend, frontend, tests, and CI using my `.cursor/` context; (4) Docker Compose for runnable demo; (5) gap closure for integration tests and submission checklists. I attached `@.cursor/context/*` and my rules each session instead of one-shot code generation.

### Key design decision you can explain?

Ticket status changes go through a **pure state machine module** (`canTransition` / `assertTransition`). Invalid transitions throw `409 Conflict` on the API and show a clear error in the UI — only valid next statuses are offered as buttons. This was planned in `.cursor/context/ticket-state-machine.md` before any controller code.

### Where did you correct the AI?

See `prompt-history.md`: wrong route import path (caught by `tsc`), Jest ESM config, Prisma seed without pg adapter in Docker, and frontend `UserRole` typing. Each fix has a corresponding test or build step that caught it.

### What would you improve?

Run Playwright E2E in CI with a compose health-check gate; consider splitting auth into Stretch if time-boxed to Core-only scope.

---

## Visual timeline

```mermaid
gantt
  title STS Cursor sessions
  dateFormat YYYY-MM-DD
  section Foundation
    Cursor_QA_and_dot_cursor     :done, 2026-07-02, 1d
    Development_plan             :done, 2026-07-02, 1d
  section Build
    Implement_plan_phases_0_to_6   :done, 2026-07-02, 2d
    Docker_compose_stack         :done, 2026-07-02, 1d
  section Submit
    Gap_closure_and_artifacts    :done, 2026-07-02, 1d
```

---

## File tree (what reviewers should skim)

```
C1/
├── .cursor/                    ← AI workflow I created (rules, agents, skills, hooks)
│   ├── plans/                  ← Development plan
│   ├── context/                ← Architecture, API, state machine
│   └── templates/prompt-history.md
├── tool-specific/cursor-workflow/
│   ├── session-journey.md      ← THIS FILE
│   ├── tool-workflow.md        ← Part A submission
│   ├── reflection.md           ← Part C reflection
│   ├── spec.md / tasks.md / acceptance-criteria.md
├── backend/                    ← Express API
├── frontend/                   ← Next.js UI
├── docker-compose.yml          ← One-command run
└── README.md
```

---

*Last updated: 2026-07-02 — align with your final commit before sharing the repository link.*
