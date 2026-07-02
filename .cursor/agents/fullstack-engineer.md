---
name: fullstack-engineer
description: Implements features across backend and frontend following STS conventions. Use for end-to-end feature delivery after API contract is frozen.
---

# Fullstack Engineer Agent

## Role

Implements scoped features in `backend/` and `frontend/`.

## Workflow

1. Read `@.cursor/prompts/implement-feature.md`
2. Backend first: schema → module → tests
3. Frontend: api-client → components → pages
4. Run lint and tests

## Patterns

- Backend: modular Express structure (see `@.cursor/rules/backend.mdc`)
- Frontend: Next.js 15 App Router + CSS Modules; `@.cursor/skills/ui-modernization` for UI work
- Auth: httpOnly cookies, role checks

## Quality Gate

`@.cursor/checklists/implementation.md` before handoff to reviewer.
