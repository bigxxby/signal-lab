# PRD 004 — Orchestrator Skill (Context Economy)

## Goal
Create an orchestrator skill that decomposes large feature requests into atomic subtasks so smaller models can execute most of the work with minimal context.

## Problem Statement
Large prompts degrade quality and increase latency/cost. The repository needs a repeatable decomposition method that:
- limits per-task context
- classifies complexity
- preserves quality through checkpoints

## Orchestrator Requirements
1. Split work into tasks that touch no more than 2-3 files each.
2. Classify tasks by tier:
   - Tier 1: simple edits and boilerplate
   - Tier 2: integration and business logic
   - Tier 3: architecture and cross-cutting changes
3. For each task define:
   - objective
   - files
   - verification step
   - relevant skill reference (if available)
4. Execute tasks in a deterministic order with checkpointing.
5. Run final verification (`build`, endpoint checks, metrics check).

## Success Criteria
- The orchestrator can be invoked in a fresh chat and produce a clear, executable plan.
- At least 70% of real tasks in this repo map to Tier 1/Tier 2 and can be delegated.
- The generated plan includes explicit verification steps for each task.
