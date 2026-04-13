# PRD 003 — Cursor AI Layer

## Goal
Make the repository predictable for AI-assisted development in a fresh chat, without relying on tribal knowledge.

## Required Artifacts
1. `.cursor/rules/`
   - stack constraints
   - code style and architecture conventions
   - observability guardrails
2. `.cursor/skills/`
   - at least 3 custom skills
   - at least 1 observability-focused skill
3. `.cursor/commands/`
   - at least 3 reusable task commands
4. `.cursor/hooks/`
   - at least 2 hooks with practical automation value
5. marketplace skills
   - at least 6 referenced skills with purpose/rationale

## Behavioral Requirements
- AI suggestions must preserve required stack components.
- New features must include metrics, logs, and Sentry behavior.
- Common workflows must be executable from commands instead of ad-hoc chat instructions.

## Acceptance Criteria
- A new chat can discover rules and execute standard workflows without human context transfer.
- Hooks catch at least one common failure mode before commit or after schema edits.
