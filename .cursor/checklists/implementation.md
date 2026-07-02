# Implementation Checklist

Complete before marking a feature done.

## Code

- [ ] Follows `.cursor/rules/backend.mdc` or `frontend.mdc`
- [ ] Smallest diff — no unrelated refactors
- [ ] No secrets in diff
- [ ] No `console.log` in production paths
- [ ] TypeScript compiles without errors

## Backend (if applicable)

- [ ] Zod validation on all inputs
- [ ] `ApiError` / `ApiResponse` used consistently
- [ ] Auth middleware on protected routes
- [ ] State machine used for status changes
- [ ] Swagger updated

## Frontend (if applicable)

- [ ] CSS Modules for component styles
- [ ] Loading and error states
- [ ] Invalid transitions handled in UI

## Database (if applicable)

- [ ] Migration created and reviewed
- [ ] Seed updated if needed
- [ ] `prisma generate` run

## Tests

- [ ] Unit tests added/updated
- [ ] State machine tests pass (if ticket status touched)
- [ ] `npm test` passes locally

## Docs

- [ ] README updated if setup/env changed
- [ ] `.cursor/context/` updated if architecture/API changed
