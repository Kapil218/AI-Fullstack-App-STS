# Tool Workflow — STS (Cursor)

## Primary AI Tool

**Cursor** — used for requirement analysis, planning, implementation, testing, debugging, code review, and documentation across the full lifecycle.

## How I Provide Project Context

I **created and maintain** a persistent `.cursor/` folder at the start of this project — it is my config, not a default Cursor template:

- **Rules** (`.cursor/rules/*.mdc`) — coding standards; auto-apply by file glob
- **Agents** (`.cursor/agents/`) — role prompts for phased work (architect, backend-engineer, etc.)
- **Skills** (`.cursor/skills/`) — workflows for state machine, testing, code review
- **Hooks** (`.cursor/hooks.json`) — scan-secrets, remind-state-machine
- **Context** (`.cursor/context/`) — architecture, API design, state machine, auth
- **Prompts, checklists, templates** — analyze, implement, test, debug, review, submission

Exercise docs in `tool-specific/cursor-workflow/` complement `.cursor/`.

**Every session** I attach:
- `@.cursor/context/project-overview.md`
- `@tool-specific/cursor-workflow/spec.md`
- Relevant `@.cursor/rules/*.mdc` for the files I am editing

## Requirement Analysis

- Used `@.cursor/prompts/analyze-requirements.md` and exercise spec
- Broke down entities (User, Ticket, Comment), state machine, auth, and acceptance criteria
- Documented API contract in `.cursor/context/api-design.md` before coding

## Planning and Design

- Phased plan: scaffold → DB/auth → tickets/state machine → comments → frontend → CI
- Architecture diagram in `.cursor/context/architecture.md`
- Tasks tracked in `tool-specific/cursor-workflow/tasks.md`

## Code Generation

- Generated backend modules following modular Express patterns (controller → service → repository)
- Generated Next.js App Router pages with CSS Modules
- Iterated when first output had wrong import paths or Jest ESM config issues

## Validating AI-Generated Code

- `npm run lint` and `npm run build` in both packages
- `npm test` — 15 state-machine tests (backend) + frontend transition map tests
- Manual verification checklist in `acceptance-criteria.md`
- Fixed TypeScript errors (route imports, User role types) before merge

## Testing

- Mandatory `ticket-state-machine.test.ts` with `it.each` for all transitions
- HTTP integration tests in `ticket-status.integration.test.ts` (supertest + PostgreSQL)
- Jest ESM config with `--experimental-vm-modules` for Node `"type": "module"` backend
- Frontend unit test for shared `ALLOWED_TRANSITIONS` map
- Playwright E2E in `frontend/e2e/` (login, ticket lifecycle, user CRUD)

## Debugging

- Jest ESM import failures → updated `jest.config.cjs` with ts-jest ESM preset
- Next.js build type error on `User.role` → typed `api.me()` return as `User`
- Docker unavailable locally → committed Prisma migration SQL for CI `migrate deploy`

## Code Review

- Self-review against `.cursor/checklists/review.md`
- Reviewer agent standards: blocking issues need suggested fixes
- Verified state machine 409 behavior and auth cookie flow

## Information I Avoid Sharing

- Production secrets, API keys, real customer data
- `.env` files (only `.env.example` committed)
- Personal credentials beyond documented dev seed users

## Reuse in a Real Project

This workflow ports to any team project:

1. `.cursor/context/` for architecture and API contracts
2. `.cursor/rules/` for enforceable standards per layer
3. `.cursor/prompts/` for phase-specific AI sessions
4. `tool-specific/cursor-workflow/` or equivalent for spec traceability
5. Prompt history template for audit trail and growth feedback

The investment in persistent context pays off on the second feature — less re-explaining, more consistent output.
