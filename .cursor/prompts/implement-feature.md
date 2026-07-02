# Implement Feature

Use when building a scoped feature with frozen API contract.

## Inputs

- `@.cursor/context/api-design.md`
- `@.cursor/rules/backend.mdc` or `@.cursor/rules/frontend.mdc`
- Acceptance criteria from spec

## Order of Implementation

1. **Database** — Prisma schema + migration + seed if needed
2. **Backend** — validators → repository → service → controller → routes
3. **Tests** — unit tests for service/state machine
4. **Frontend** — types → api-client → components → page
5. **Docs** — Swagger annotations, README if setup changes

## Backend Module Checklist

- [ ] Zod validators for body/params/query
- [ ] Repository with typed Prisma queries
- [ ] Service throws `ApiError` appropriately
- [ ] Controller uses `asyncHandler` + `ApiResponse`
- [ ] Routes registered in `routes/v1/index.ts`
- [ ] Auth/permission middleware applied

## Frontend Checklist

- [ ] CSS Module co-located
- [ ] Loading and error states
- [ ] API errors displayed to user
- [ ] `"use client"` only where needed

## Quality Gate

Run `npm run lint` and `npm test` in affected package before marking done.
