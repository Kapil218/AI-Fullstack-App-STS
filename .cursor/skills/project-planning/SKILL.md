---
name: project-planning
description: Breaks STS work into tasks and manages Core vs Stretch scope. Use at project start or sprint planning.
---

# Project Planning — STS

## Core Scope (~8–12h app + artifacts)

Mandatory: tickets, comments, state machine, search/filter, auth, unit tests, workflow docs.

## Suggested Task Order

1. Monorepo scaffold (`backend/`, `frontend/`)
2. Prisma schema + seed + auth module
3. Ticket module + state machine + tests
4. Comment module
5. Frontend: login → list → detail → forms
6. Search/filter UI
7. Docker + CI
8. Exercise artifacts + reflection

## Stretch (optional)

- User CRUD, pagination, Swagger polish, E2E

## Output

Update `tool-specific/cursor-workflow/tasks.md` with checkboxes.
