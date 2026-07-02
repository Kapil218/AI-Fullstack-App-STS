---
name: integration-testing
description: Guides Jest unit test strategy for STS backend services and state machine. Use when writing or reviewing tests (unit-only scope).
---

# Unit Testing — STS

**Note:** STS uses Jest unit tests only — not full integration/E2E in Core.

## Mandatory Suite

`ticket-state-machine.test.ts` — all transitions.

## Service Test Pattern

```typescript
jest.mock("../repositories/ticket.repository.js");

describe("ticketService.updateStatus", () => {
  it("rejects OPEN → RESOLVED", async () => {
    ticketRepository.findById.mockResolvedValue({ status: "OPEN", ... });
    await expect(ticketService.updateStatus("id", "RESOLVED"))
      .rejects.toMatchObject({ statusCode: 409 });
  });
});
```

## Commands

```bash
cd backend && npm test
cd frontend && npm test
```

## Coverage Focus

State machine branches > happy paths > edge cases.
