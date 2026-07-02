# Ticket Status State Machine

## Purpose

The state machine is the **signature judgment piece** of STS Core. All status changes must pass through centralized transition logic in the backend service layer.

## States

| Status | Description |
|--------|-------------|
| `OPEN` | Newly created, not yet worked |
| `IN_PROGRESS` | Actively being handled |
| `RESOLVED` | Fix/work complete, awaiting closure |
| `CLOSED` | Terminal — successfully completed |
| `CANCELLED` | Terminal — abandoned or invalid |

## Allowed Transitions

```mermaid
stateDiagram-v2
    [*] --> OPEN
    OPEN --> IN_PROGRESS
    OPEN --> CANCELLED
    IN_PROGRESS --> RESOLVED
    IN_PROGRESS --> CANCELLED
    RESOLVED --> CLOSED
    CLOSED --> [*]
    CANCELLED --> [*]
```

| From | To | Allowed |
|------|-----|---------|
| OPEN | IN_PROGRESS | ✅ |
| OPEN | CANCELLED | ✅ |
| IN_PROGRESS | RESOLVED | ✅ |
| IN_PROGRESS | CANCELLED | ✅ |
| RESOLVED | CLOSED | ✅ |
| * | * (any other) | ❌ |

## Implementation Location

```
backend/src/modules/ticket/
  services/
    ticket-state-machine.ts    # Pure transition validation
    ticket.service.ts          # Calls state machine before update
```

## API Behavior

- Endpoint: `PATCH /api/v1/tickets/:id/status` with body `{ "status": "IN_PROGRESS" }`
- Valid transition: `200` with updated ticket
- Invalid transition: `409 Conflict` with message e.g. `"Cannot transition from OPEN to RESOLVED"`

## Frontend Behavior

- Status dropdown/buttons show only **valid next states** for current status
- On 409: display error message; do not update local state
- Disable invalid options rather than allowing silent failure

## Test Requirements

Unit tests in `ticket-state-machine.test.ts` must cover every allowed transition (success) and representative invalid transitions (failure).
