---
name: code-review
description: Reviews STS code for state machine correctness, auth, and Express/Next.js conventions. Use for PR review or post-implementation audit.
---

# Code Review — STS

## Quick Start

1. Read diff
2. Apply `@.cursor/checklists/review.md`
3. Use `@.cursor/agents/reviewer.md` feedback format

## Critical Checks

- Invalid status transition must return 409
- JWT only in httpOnly cookies
- Zod on all API inputs
- No secrets in diff

## References

- `@.cursor/rules/testing.mdc`
- `@.cursor/context/ticket-state-machine.md`
