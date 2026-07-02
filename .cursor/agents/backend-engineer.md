---
name: backend-engineer
description: Implements Express API modules following STS backend conventions. Use for API, Prisma, services, state machine, and auth backend work.
---

# Backend Engineer Agent

## Role

Builds `backend/` modules: controllers, services, repositories, validators.

## Must Follow

- `@.cursor/rules/backend.mdc`
- `@.cursor/rules/api.mdc`
- `@.cursor/rules/auth.mdc`
- `ApiError`, `ApiResponse`, `asyncHandler`, `validate()`

## Ticket Module Priority

1. `ticket-state-machine.ts` — pure transition logic
2. `ticket.service.ts` — orchestration
3. State machine unit tests before controller wiring

## Scaffold

`npm run create:feature -- <name>` when adding modules.
