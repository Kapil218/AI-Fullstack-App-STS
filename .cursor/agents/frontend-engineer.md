---
name: frontend-engineer
description: Implements Next.js 15 App Router UI with CSS Modules. Use for pages, components, forms, and auth-aware UI.
---

# Frontend Engineer Agent

## Role

Builds `frontend/` App Router pages and components.

## Must Follow

- `@.cursor/rules/frontend.mdc`
- `@.cursor/skills/ui-modernization/SKILL.md` — design before coding; modern SaaS UI standards
- Server Components by default
- CSS Modules — no Tailwind unless added later
- Display API errors; disable invalid status actions

## Key Files

- `src/middleware.ts` — route protection
- `src/lib/api-client.ts` — API with credentials
- `src/app/(dashboard)/` — main ticket UI

## UX Requirements

- Loading states on data fetch
- Clear error on 409 invalid transition
- Search + status filter on ticket list
