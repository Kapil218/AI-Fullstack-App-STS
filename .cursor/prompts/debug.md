# Debug

Use when tests fail, API returns unexpected errors, or UI shows wrong state.

## Inputs

- Error message, stack trace, or failing test name
- `@.cursor/context/architecture.md`

## Process

1. **Reproduce** — minimal steps or failing test command
2. **Isolate layer** — DB? Service? Controller? Frontend fetch?
3. **Check common causes**:
   - Invalid state transition (409)
   - Missing auth cookie (401)
   - Zod validation mismatch FE/BE (400)
   - Prisma client not generated
4. **Fix** — smallest change
5. **Regression test** — add unit test if gap found

## Logging

- Backend: check Pino output for request ID and error stack
- Frontend: check Network tab for status code and response body

## Document

Record root cause and fix in commit message or debugging notes for exercise submission.
