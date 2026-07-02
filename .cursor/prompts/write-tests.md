# Write Tests

Use when adding or updating Jest unit tests.

## Inputs

- `@.cursor/rules/testing.mdc`
- `@.cursor/context/ticket-state-machine.md` (for status tests)

## Priority Order

1. State machine transition tests (mandatory)
2. Service layer business logic
3. Validator edge cases
4. Frontend component behavior (error states, disabled buttons)

## State Machine Test Template

```typescript
describe("ticketStateMachine", () => {
  it.each([
    ["OPEN", "IN_PROGRESS", true],
    ["OPEN", "RESOLVED", false],
  ])("transition from %s to %s => allowed=%s", (from, to, allowed) => {
    const result = canTransition(from, to);
  });
});
```

## Mocking

- Mock repositories in service tests
- Mock `api-client` in frontend tests
- Do not connect to real database in unit tests

## Quality Gate

All state machine branches covered; tests pass locally.
