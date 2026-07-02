# Review Checklist

Use before merge or submission.

## Correctness

- [ ] Acceptance criteria met
- [ ] State machine: valid transitions work; invalid rejected with 409
- [ ] Auth: protected routes require login; roles enforced
- [ ] Search and status filter work end-to-end

## Security

- [ ] No secrets committed
- [ ] Passwords hashed; JWT in httpOnly cookies only
- [ ] Input validated on backend (Zod)
- [ ] CORS and Helmet configured

## Code Quality

- [ ] Matches modular Express module patterns (backend)
- [ ] Next.js App Router conventions (frontend)
- [ ] No placeholder/TODO in production paths
- [ ] Error handling consistent

## Tests

- [ ] State machine unit tests present and passing
- [ ] Service tests for changed logic
- [ ] CI would pass lint + test

## Documentation

- [ ] README setup instructions accurate
- [ ] API docs match implementation
- [ ] PR description complete

## Reviewer Standards

- Every blocking comment includes suggested fix or pattern reference
- No personal style nitpicks without project rule backing
