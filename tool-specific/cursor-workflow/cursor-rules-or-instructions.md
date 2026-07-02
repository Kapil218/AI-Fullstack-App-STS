# Cursor Rules & Instructions — STS

## How This Project Uses Cursor

STS is built **spec-driven** with a **developer-authored** `.cursor/` folder and `tool-specific/cursor-workflow/`. I created the Cursor config (rules, agents, skills, hooks, context) before building the app — AI is used across the lifecycle, not only for code generation.

## Persistent Context Map

| Need | Attach |
|------|--------|
| Any session | `@.cursor/context/project-overview.md` |
| Backend work | `@.cursor/rules/backend.mdc` |
| Frontend work | `@.cursor/rules/frontend.mdc`, `@.cursor/skills/ui-modernization` |
| Status changes | `@.cursor/context/ticket-state-machine.md`, `@.cursor/skills/state-machine-design` |
| Auth | `@.cursor/context/auth-design.md`, `@.cursor/rules/auth.mdc` |
| Tests | `@.cursor/prompts/write-tests.md`, `@.cursor/rules/testing.mdc` |
| New feature | `@.cursor/prompts/implement-feature.md` |
| Review | `@.cursor/prompts/review.md`, `@.cursor/skills/code-review` |

## Rules Inventory (`.cursor/rules/`)

| Rule | Scope |
|------|-------|
| `global.mdc` | Always apply — security, git, quality |
| `ai-workflow.mdc` | Always apply — phases, artifacts |
| `backend.mdc` | `backend/**` — modular Express patterns |
| `frontend.mdc` | `frontend/**` — Next.js 15 + CSS Modules |
| `api.mdc` | API contracts |
| `database.mdc` | Prisma/PostgreSQL |
| `auth.mdc` | JWT cookies, RBAC |
| `testing.mdc` | Jest unit tests |
| `documentation.mdc` | Docs standards |
| `docker-ci.mdc` | Docker + GitHub Actions |

## Agents (`.cursor/agents/`)

Use role-specific agents for phased work: `project-manager`, `architect`, `database-engineer`, `backend-engineer`, `frontend-engineer`, `qa-engineer`, `reviewer`, `debugger`, `documentation-engineer`, `fullstack-engineer`.

## Skills (`.cursor/skills/`)

Invoke for specialized workflows: `requirement-analysis`, `feature-development`, `ui-modernization`, `state-machine-design`, `integration-testing`, `code-review`, `debugging`, `documentation`, `project-planning`.

## Hooks (`.cursor/hooks.json`)

- **scan-secrets** — warns on likely secrets in prompts
- **remind-state-machine** — nudges test coverage when ticket module edits

## Iteration Beyond First Output

1. Generate → run tests → fix failures
2. Review against `acceptance-criteria.md`
3. Correct AI mistakes; log in `templates/prompt-history.md`
4. Update spec/tasks when scope changes

## Traceability

```
spec.md → tasks.md → implementation → acceptance-criteria.md → tests → PR
```

Each commit should map to a task checkbox where possible.

## Session journey (for submission)

Full chronicle of Cursor sessions, planning Q&A, and execution: [session-journey.md](./session-journey.md)

## Tool Workflow Document

For exercise Part A, also author `tool-workflow.md` covering how you use Cursor for requirements, planning, codegen, validation, testing, debugging, review, and what you avoid sharing.
