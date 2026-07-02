# Spec — STS Support Ticket System

## Vision

Deliver Core ticket management with auth, comments, search/filter, and a backend-enforced status state machine. Frontend shows meaningful errors for invalid operations.

## Entities

### User
- `id`, `name`, `email`, `passwordHash`, `role` (ADMIN | AGENT | USER)
- Seeded; Stretch adds user management UI

### Ticket
- `id`, `title`, `description`, `priority` (LOW | MEDIUM | HIGH | URGENT)
- `status` (OPEN | IN_PROGRESS | RESOLVED | CLOSED | CANCELLED)
- `assignedToId`, `createdById`, `createdAt`, `updatedAt`

### Comment
- `id`, `ticketId`, `message`, `createdById`, `createdAt`

## Features — Core

| # | Feature | Backend | Frontend |
|---|---------|---------|----------|
| 1 | Login / logout | JWT httpOnly cookies | Login page, middleware |
| 2 | Create ticket | POST /tickets | Create form |
| 3 | List tickets | GET /tickets + search/status | List page |
| 4 | Ticket detail | GET /tickets/:id | Detail page |
| 5 | Update fields | PATCH /tickets/:id | Edit form |
| 6 | Status change | PATCH /tickets/:id/status | Status control |
| 7 | Comments | POST/GET comments | Comment thread |
| 8 | Search/filter | Query params | Search bar + status dropdown |

## State Machine (Core)

```
OPEN         → IN_PROGRESS, CANCELLED
IN_PROGRESS  → RESOLVED, CANCELLED
RESOLVED     → CLOSED
```

Invalid → **409 Conflict** (backend) + UI error message.

## Features — Stretch

- User CRUD, pagination, priority/assignee filters
- Swagger polish, full Docker stack, extra test tiers

## Non-Functional

- Data persists across restart (PostgreSQL)
- No secrets in repo
- README runnable setup
- Jest state machine tests pass in CI
