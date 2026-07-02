# STS — Support Ticket System

## Overview

STS is a full-stack support ticket management application built as an **AI Capability Exercise**. Internal users create, update, comment on, search, and progress tickets through a defined lifecycle with enforced state machine rules.

## Monorepo Layout

```
C1/
├── backend/          # Express + Prisma API
├── frontend/         # Next.js 15+ App Router + CSS Modules
├── tool-specific/
│   └── cursor-workflow/   # Exercise artifacts
├── .cursor/          # AI workflow: rules, agents, skills, hooks
├── docker-compose.yml
└── README.md
```

## Tech Stack

| Layer | Technology |
|-------|------------|
| Backend | Node.js, Express 5, TypeScript, Prisma, PostgreSQL, Zod, Pino |
| Frontend | Next.js 15+ App Router, TypeScript, CSS Modules |
| Auth | JWT in httpOnly cookies (access + refresh) |
| Tests | Jest unit tests (mandatory state-machine coverage) |
| Infra | Docker Compose, GitHub Actions CI |

## Core Entities

- **User** — id, name, email, role (ADMIN | AGENT | USER); seeded + auth
- **Ticket** — id, title, description, priority, status, assignedTo, createdBy, timestamps
- **Comment** — id, ticketId, message, createdBy, createdAt

## Signature Feature

Ticket **status state machine** — invalid transitions rejected by backend and handled in UI:

```
OPEN         → IN_PROGRESS
IN_PROGRESS  → RESOLVED
RESOLVED     → CLOSED
OPEN         → CANCELLED
IN_PROGRESS  → CANCELLED
```

## Roles

| Role | Scope |
|------|-------|
| ADMIN | Full system access |
| AGENT | Manage all tickets, status changes, assignments |
| USER | Create and view own tickets, add comments |

## Key References

- State machine: `.cursor/context/ticket-state-machine.md`
- API design: `.cursor/context/api-design.md`
- Auth: `.cursor/context/auth-design.md`
- Architecture: `.cursor/context/architecture.md`

## Local Development Ports (default)

| Service | Port |
|---------|------|
| Backend API | 5000 |
| Frontend | 3000 |
| PostgreSQL | 5432 |
