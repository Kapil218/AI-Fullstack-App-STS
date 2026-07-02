---
name: feature-development
description: End-to-end feature workflow for STS from schema to UI. Use when implementing a new ticket-related feature or API endpoint.
---

# Feature Development — STS

## Prerequisites

- API contract in `.cursor/context/api-design.md` or spec
- `@.cursor/prompts/implement-feature.md`

## Backend Steps

1. `npm run create:feature -- <name>` (or manual module folders)
2. Prisma model/migration if needed
3. validators → repository → service → controller → routes
4. Register in `routes/v1/index.ts`
5. Unit tests for service logic

## Frontend Steps

1. Read `@.cursor/skills/ui-modernization/SKILL.md` — analyze UX and design before coding
2. Add types in `src/types/`
3. Extend `lib/api-client.ts`
4. Build reusable components with CSS Modules
5. Wire page in `app/(dashboard)/`

## Ticket Features

Always route status changes through state machine — never PATCH `status` in generic update without validation.

## Done When

`@.cursor/checklists/implementation.md` complete.
