# Project Context — STS (Cursor Workflow)

## Product

**STS — Support Ticket System** — AI Capability Exercise full-stack mini project.

## Business Problem

Internal support desk needs to track tickets from creation through resolution with enforced lifecycle rules. Users authenticate, create tickets, assign agents, add comments, search/filter, and change status only through valid transitions.

## Technical Context for AI

| Area | Decision |
|------|----------|
| Monorepo | `backend/` + `frontend/` at repo root |
| Backend pattern | Modular Express (controller → service → repository) |
| Frontend | Next.js 15+ App Router, CSS Modules |
| Database | PostgreSQL + Prisma |
| Auth | JWT httpOnly cookies; roles ADMIN, AGENT, USER |
| Tests | Jest unit tests; mandatory state machine coverage |
| Infra | Docker Compose + GitHub Actions |

## How to Provide Context to Cursor

1. **Use the `.cursor/` config I created** — rules, agents, skills, hooks, context (see [cursor-rules-or-instructions.md](./cursor-rules-or-instructions.md))
2. `@.cursor/context/project-overview.md` — start every session
3. `@tool-specific/cursor-workflow/spec.md` — feature scope
4. `@.cursor/context/ticket-state-machine.md` — status work
5. Relevant `@.cursor/rules/*.mdc` for backend or frontend files
6. `@.cursor/agents/<role>.md` when delegating a phase

## What NOT to Share with AI

- Production secrets, real customer data
- Personal credentials beyond documented dev seed users

## Reuse in Real Projects

This `.cursor/` structure (rules, context, agents, skills, checklists) is portable to any Node + Next.js product team.
