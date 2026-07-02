# Architecture — STS

## System Diagram

```mermaid
flowchart LR
  subgraph client [Frontend - Next.js]
    UI[React Components]
    MW[middleware.ts]
    API_CLIENT[lib/api-client]
  end

  subgraph server [Backend - Express]
    ROUTES[Routes v1]
    AUTH_MW[auth.middleware]
    VALIDATE[validate.middleware]
    CTRL[Controllers]
    SVC[Services]
    SM[state-machine]
    REPO[Repositories]
  end

  subgraph data [Data]
  PG[(PostgreSQL)]
  end

  UI --> API_CLIENT
  MW --> UI
  API_CLIENT -->|httpOnly cookies| ROUTES
  ROUTES --> AUTH_MW --> VALIDATE --> CTRL
  CTRL --> SVC --> SM
  SVC --> REPO --> PG
```

## Layer Responsibilities

| Layer | Responsibility |
|-------|----------------|
| Controller | HTTP in/out, status codes, `ApiResponse` |
| Service | Business rules, authz checks, state machine |
| Repository | Prisma queries only |
| State machine | Pure function: `(current, next) => result` |

## Frontend Architecture

- **Server Components**: initial data where cookies forwarded
- **Client Components**: forms, status buttons, search/filter UI
- **middleware.ts**: auth gate for `(dashboard)` route group
- **lib/api-client.ts**: fetch wrapper with credentials, error parsing

## Cross-Cutting Concerns

| Concern | Backend | Frontend |
|---------|---------|----------|
| Validation | Zod validators | Zod + form errors |
| Errors | ApiError + errorMiddleware | error.tsx + toast/banner |
| Logging | Pino | — |
| Rate limit | express-rate-limit | — |

## Deployment (Stretch)

- Docker Compose: postgres + api + web
- CI: lint → build → test on every PR
