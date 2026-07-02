# Acceptance Criteria — STS Core + Stretch

## Authentication

- [x] User can log in with email/password; receives httpOnly cookies
- [x] User can log out; cookies cleared
- [x] Unauthenticated access to dashboard redirects to login
- [x] `GET /api/v1/auth/me` returns current user with role
- [x] AGENT can access ticket management; USER has restricted scope per design

## Tickets — CRUD

- [x] User can create a ticket via UI (title, description, priority required)
- [x] User can view all tickets (role-appropriate) from database
- [x] User can open ticket detail view with comments
- [x] User can update title, description, priority, assignee (authorized roles)
- [x] Backend rejects missing/invalid required fields with 400

## State Machine

- [x] OPEN → IN_PROGRESS succeeds
- [x] IN_PROGRESS → RESOLVED succeeds
- [x] RESOLVED → CLOSED succeeds
- [x] OPEN → CANCELLED succeeds
- [x] IN_PROGRESS → CANCELLED succeeds
- [x] OPEN → RESOLVED fails with 409
- [x] CLOSED → any fails with 409
- [x] Frontend shows error on invalid transition attempt
- [x] UI only offers valid next statuses

## Comments

- [x] User can add comment on ticket
- [x] Comments display with author and timestamp
- [x] Comments persist after restart

## Search & Filter

- [x] Keyword search matches title/description
- [x] Filter by status works
- [x] Combined search + filter works
- [x] Filter by priority works (Stretch)
- [x] Filter by assignee works (Stretch)
- [x] Pagination works (Stretch)

## User Management (Stretch)

- [x] Admin can list users with search and role filter
- [x] Admin can create, update, and delete users via UI
- [x] Non-admin redirected from `/users`

## Persistence & Setup

- [x] PostgreSQL stores all data; survives API restart
- [x] Migration + seed scripts documented
- [x] README steps run app locally without undeclared steps

## Tests

- [x] `ticket-state-machine` unit tests pass
- [x] HTTP integration tests for state machine pass (supertest)
- [x] Valid transitions tested as success
- [x] Invalid transitions tested as failure (409 semantics)
- [x] Playwright E2E tests for login, tickets, and user CRUD

## Security

- [x] No secrets in repository
- [x] Passwords bcrypt-hashed in database

## Exercise Artifacts

- [x] cursor-workflow folder complete
- [x] Prompt history committed (expanded lifecycle entries)
- [x] Reflection included
- [x] PR description template populated
