# Code Review

Use before opening PR or after significant AI-generated changes.

## Inputs

- `@.cursor/agents/reviewer.md`
- `@.cursor/checklists/review.md`
- Git diff

## Review Focus

1. State machine correctness
2. Auth on all protected routes
3. No secrets in diff
4. Tests for changed behavior
5. Matches modular Express patterns (backend) / Next.js App Router (frontend)

## Output Format

- 🔴 **Blocking**: must fix
- 🟡 **Suggestion**: consider
- 🟢 **Nice to have**: optional

Every blocking comment includes suggested fix or rule reference.
