# Submission Checklist

## Code + Infra
- [x] Working Signal Lab application
- [x] `docker-compose.yml` — PG, Prometheus, Grafana, Loki, API, Web
- [x] Prisma schema and migrations
- [x] Grafana dashboard (provisioned)
- [x] 5 scenario types: success, slow_request, system_error, validation_error, high_load

## Observability
- [x] Prometheus metrics: counters, histograms, gauges via prom-client
- [x] Structured logging: Winston → Loki
- [x] Sentry error capture (configurable via SENTRY_DSN)
- [x] Grafana dashboard with metrics + logs panels

## Cursor AI Layer
- [x] `.cursor/rules/` — 3 rule files (stack-constraints, code-style, observability-guardrails)
- [x] `.cursor/skills/` — 5 skills (add-scenario, add-observability, add-api-endpoint, orchestrator, marketplace-skills)
- [x] `.cursor/commands/` — 3 commands (dev-up, test-scenario, add-migration)
- [x] `.cursor/hooks/` — 2 hooks (pre-commit-lint, post-schema-change)
- [x] 6 marketplace skills documented with rationale
- [x] 1 orchestrator skill with task decomposition + context economy

## Documentation
- [x] README with launch, verification, stop instructions
- [x] AI layer description
- [x] Demo walkthrough
- [x] PRD package (`prds/001-004`)
- [x] `RUBRIC.md` with scoring criteria
