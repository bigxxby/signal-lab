# Signal Lab

Observability playground — run scenarios that generate metrics, logs, and errors. Observe results in Grafana, Prometheus, and Sentry.

## Prerequisites

- Docker Desktop (or Docker Engine + Compose v2)
- Free ports: `3000`, `3001`, `3002`, `3100`, `5432`, `9090`

## Quick Start

```bash
cp .env.example .env
docker compose up -d --build
```

Wait ~30 seconds for all services to start, then:

| Service | URL |
|---------|-----|
| **Signal Lab UI** | http://localhost:3000 |
| **API** | http://localhost:3001 |
| **API Metrics** | http://localhost:3001/metrics |
| **Grafana (embedded page)** | http://localhost:3000/grafana |
| **Grafana (direct)** | http://localhost:3002 (admin/admin) |
| **Prometheus** | http://localhost:9090 |
| **Loki** | http://localhost:3100 |

## Run Instructions (Step-by-step)

1. Start services:
   ```bash
   docker compose up -d --build
   ```
2. Check containers:
   ```bash
   docker compose ps
   ```
3. Basic health checks:
   ```bash
   curl http://localhost:3001/health
   curl http://localhost:3001/metrics
   curl http://localhost:3100/ready
   ```
4. Open UI: http://localhost:3000
5. Open embedded dashboard: http://localhost:3000/grafana

## Demo Walkthrough

1. Open http://localhost:3000
2. Click **"System Error"** scenario button
3. Observe the run appears in Run History with `failed` status
4. Open http://localhost:3001/metrics — see `scenario_runs_total` and `scenario_errors_total` incremented
5. Open http://localhost:3000/grafana (or direct Grafana at http://localhost:3002)
   - Metrics panels show scenario run rates and error rates
   - Logs panel shows structured logs from Loki
6. Click **"Success"** and **"Slow Request"** scenarios — observe different metrics patterns
7. If `SENTRY_DSN` is configured, error scenarios will appear in your Sentry project

## Available Scenarios

| Scenario | What it does |
|----------|-------------|
| `success` | Completes successfully (200-500ms) |
| `slow_request` | Simulates slow response (2-5s) |
| `system_error` | Throws error → Sentry + error metrics |
| `validation_error` | Validation failure → structured logs + Sentry |
| `high_load` | Concurrent operations → multiple log entries |

## Manual Scenario Test (CLI)

Run one error scenario from terminal:

```bash
curl -X POST http://localhost:3001/api/scenarios \
  -H 'Content-Type: application/json' \
  -d '{"scenario":"system_error"}'
```

Then verify:

```bash
curl http://localhost:3001/api/scenarios
curl http://localhost:3001/metrics
```

## Stopping

```bash
docker compose down
docker compose down -v  # also removes database volume
```

## Troubleshooting

- Docker daemon unavailable:
  - Start Docker Desktop and retry `docker compose up -d --build`
- API not healthy yet:
  - Wait 10-20s and run `docker compose logs --since 2m api`
- Dashboard has no data:
  - Run at least one scenario from UI, then refresh Grafana page

## Architecture

```
apps/web/     — Next.js frontend (shadcn/ui, TanStack Query, React Hook Form)
apps/api/     — NestJS backend (Prisma, Prometheus, Sentry, Winston→Loki)
grafana/      — Provisioned datasources and dashboards
prometheus/   — Prometheus scrape config
```

## Cursor AI Layer

The `.cursor/` directory contains artifacts for AI-assisted development:

### Rules (`.cursor/rules/`)
- **stack-constraints.md** — enforces the required technology stack
- **code-style.md** — TypeScript, NestJS, React conventions
- **observability-guardrails.md** — every feature must include metrics, logs, error tracking

### Skills (`.cursor/skills/`)
- **add-scenario.md** — step-by-step guide to add a new observability scenario
- **add-observability.md** — how to add metrics, logging, and Sentry to any feature
- **add-api-endpoint.md** — NestJS endpoint creation pattern
- **orchestrator.md** — multi-agent task decomposition for complex features
- **marketplace-skills.md** — 6 integrated marketplace skills with rationale

### Commands (`.cursor/commands/`)
- **dev-up.md** — start the full development environment
- **test-scenario.md** — run and verify a specific scenario
- **add-migration.md** — create Prisma migration after schema changes

### Hooks (`.cursor/hooks/`)
- **pre-commit-lint.sh** — fails when `console.log` appears or observability checks are missing
- **post-schema-change.sh** — regenerates Prisma client and validates API build
- **hooks.json** — hook registration (`pre-commit`, `post-file-change`)

### Orchestrator Skill
The orchestrator (`orchestrator.md`) decomposes complex tasks into atomic subtasks classified by complexity tier (1-3). Tier 1 tasks are delegable to small models, preserving context for complex decisions. It references other skills to avoid re-explaining patterns.

## PRD Package

- `prds/001_prd-platform-foundation.md`
- `prds/002_prd-observability-demo.md`
- `prds/003_prd-cursor-ai-layer.md`
- `prds/004_prd-orchestrator.md`
- `RUBRIC.md`

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `SENTRY_DSN` | (empty) | Sentry DSN for error tracking |

Create `.env` from `.env.example` to configure.
