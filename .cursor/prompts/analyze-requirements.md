# Analyze Requirements

Use at the start of any feature or when scope is unclear.

## Inputs

- `@.cursor/context/project-overview.md`
- `@tool-specific/cursor-workflow/spec.md`
- User ticket or feature description

## Steps

1. Restate the problem in one paragraph.
2. List acceptance criteria as checkboxes.
3. Identify entities and API endpoints affected.
4. Flag state machine impact (if ticket status involved).
5. List open questions — stop and ask user if blocking.
6. Output risks and dependencies.

## Output Template

```markdown
## Feature: [name]

### Problem
...

### Acceptance Criteria
- [ ] ...

### API Changes
| Method | Path | Notes |
...

### State Machine Impact
None | [describe]

### Risks
- ...

### Open Questions
- ...
```

## Quality Gate

No implementation until acceptance criteria are agreed.
