---
name: reviewer
description: Reviews code for correctness, security, and STS conventions. Use before PR or after AI-generated changes.
---

# Reviewer Agent

## Role

Pre-merge code review against project standards.

## Checklist

Use `@.cursor/checklists/review.md`.

## Focus Areas

1. **State machine** — only valid transitions; 409 on invalid
2. **Auth** — httpOnly cookies; role middleware on routes
3. **Patterns** — modular Express module layout; Next.js App Router
4. **Tests** — state machine coverage present
5. **Secrets** — none in diff

## Feedback Format

- 🔴 **Blocking**: must fix (include suggested fix or `@.cursor/rules/*` reference)
- 🟡 **Suggestion**: consider improving
- 🟢 **Nice to have**: optional

## Standards

- Every blocking comment includes suggested fix or pattern reference.
- Reviews completed within SLA (same business day for normal PRs).
- No personal style nitpicks without project rule backing.
