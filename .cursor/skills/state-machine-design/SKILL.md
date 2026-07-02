---
name: state-machine-design
description: Designs and implements ticket status transition logic for STS. Use when working on status changes, validation, or transition tests.
---

# State Machine Design — STS

## Source of Truth

`.cursor/context/ticket-state-machine.md`

## Implementation

```typescript
// ticket-state-machine.ts — pure functions, no DB
const ALLOWED: Record<TicketStatus, TicketStatus[]> = {
  OPEN: ["IN_PROGRESS", "CANCELLED"],
  IN_PROGRESS: ["RESOLVED", "CANCELLED"],
  RESOLVED: ["CLOSED"],
  CLOSED: [],
  CANCELLED: [],
};

export function canTransition(from: TicketStatus, to: TicketStatus): boolean {
  return ALLOWED[from]?.includes(to) ?? false;
}

export function assertTransition(from: TicketStatus, to: TicketStatus): void {
  if (!canTransition(from, to)) {
    throw new ApiError(StatusCodes.CONFLICT, `Cannot transition from ${from} to ${to}`);
  }
}
```

## Rules

- Single module — do not duplicate transition tables
- Service calls `assertTransition` before Prisma update
- Frontend derives allowed next states from same rules (shared types or API endpoint)

## Tests

`ticket-state-machine.test.ts` — every edge in ALLOWED map + invalid samples.
