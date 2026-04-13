# Skill: Orchestrator — Multi-Agent Task Executor

## Purpose
Decomposes complex tasks into atomic subtasks that can be delegated to small models, preserving context economy. Use this skill when implementing a feature that spans multiple files, layers, or concerns.

## How it works

1. **Decompose** — Break the user request into atomic tasks. Each task must:
   - Touch at most 2-3 files
   - Have a clear input/output
   - Be independently verifiable

2. **Classify** — Assign each task a complexity tier:
   - **Tier 1 (Simple)**: File edits, config changes, boilerplate — delegable to small models
   - **Tier 2 (Medium)**: Business logic, integration, testing — needs context
   - **Tier 3 (Complex)**: Architecture decisions, cross-cutting concerns — needs full context

3. **Plan** — Output a numbered plan:
```
## Task Plan
1. [Tier 1] Create DTO in apps/api/src/<feature>/dto/<name>.dto.ts
2. [Tier 1] Add Prisma model to schema.prisma
3. [Tier 2] Implement service method in <feature>.service.ts
4. [Tier 1] Add controller endpoint
5. [Tier 1] Add observability (metrics + logs)
6. [Tier 2] Create frontend component
7. [Tier 1] Update Grafana dashboard JSON
```

4. **Execute** — Work through tasks sequentially. For each:
   - State the task clearly
   - Reference the relevant skill if applicable (`add-scenario`, `add-observability`, `add-api-endpoint`)
   - Implement minimally
   - Verify (build check or curl test)

5. **Verify** — After all tasks:
   - Run `docker compose build` to verify compilation
   - Test endpoint with curl
   - Check metrics at `/metrics`

## Context Economy Rules

- **Never load entire files** when only a section is needed
- **Reference skills** instead of re-explaining patterns
- **Tier 1 tasks** should be completable with just the task description + skill reference
- **Batch related file edits** (e.g., all DTO + controller + module registration)
- **Checkpoint progress** — mark each task done before moving to next

## Example Usage

User: "Add a new scenario that simulates a memory leak"

Orchestrator output:
```
## Decomposition

1. [Tier 1] Add scenario type to SCENARIO_TYPES array
   Skill: add-scenario
   Files: apps/api/src/scenario/scenario.service.ts

2. [Tier 1] Implement scenario logic in executeScenario switch
   Skill: add-scenario
   Files: apps/api/src/scenario/scenario.service.ts

3. [Tier 1] Add memory-specific metric (gauge for simulated memory)
   Skill: add-observability
   Files: apps/api/src/metrics/metrics.service.ts

4. [Tier 1] Add Grafana panel for memory metric
   Files: grafana/provisioning/dashboards/signal-lab.json

5. [Tier 2] Test: run scenario, verify metrics + logs + Sentry
   Command: test-scenario memory_leak
```
