# Observability Guardrails

## Every new feature MUST include:

1. **Metrics** — increment counters, observe histograms via `MetricsService`
2. **Structured logs** — use `logger.info/warn/error` from `apps/api/src/common/logger.ts`, always include context (scenarioId, etc.)
3. **Error reporting** — catch errors and call `Sentry.captureException(error, { tags, extra })`

## Anti-patterns to AVOID:
- `console.log` — always use the Winston logger
- Metrics without labels — every counter/histogram must have meaningful labels
- Swallowing errors — always log AND report to Sentry
- Unstructured log messages — always pass an object as second arg to logger

## Grafana Dashboard
- When adding new metrics, update the dashboard JSON in `grafana/provisioning/dashboards/signal-lab.json`
- Use `rate()` for counters, `histogram_quantile()` for histograms
