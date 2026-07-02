---
name: requirement-analysis
description: Analyzes STS requirements and produces acceptance criteria. Use before coding any feature or at exercise start.
---

# Requirement Analysis — STS

## Process

Follow `@.cursor/prompts/analyze-requirements.md`.

## STS-Specific Questions

1. Does this touch ticket status? → state machine rules apply
2. Which roles can perform this action?
3. Is this Core or Stretch?
4. What tests prove correctness?

## Output Locations

- `tool-specific/cursor-workflow/spec.md`
- `tool-specific/cursor-workflow/acceptance-criteria.md`

## Gate

No implementation until acceptance criteria written.
