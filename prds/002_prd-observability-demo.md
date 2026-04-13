# PRD 002 — Observability Demo

## Goal
Provide a hands-on observability playground where each scenario produces verifiable metrics, logs, and (optionally) Sentry events.

## Scenarios
- `success`: normal completion path.
- `slow_request`: increased latency.
- `system_error`: operational failure.
- `validation_error`: bad input simulation.
- `high_load`: concurrent internal operations.

## Observability Requirements
1. **Prometheus metrics**
   - `scenario_runs_total{scenario,status}`
   - `scenario_errors_total{scenario,error_type}`
   - `scenario_run_duration_seconds` histogram
   - `active_scenarios` gauge
2. **Structured logs**
   - JSON logs with scenario metadata.
   - Logs delivered to Loki and queryable in Grafana.
3. **Sentry**
   - Error scenarios call `Sentry.captureException`.
   - Scenario context attached via tags and extra payload.

## Dashboard Requirements
- Provisioned Grafana dashboard with:
  - run rate panel
  - error rate panel
  - duration quantiles panel
  - active scenario stat
  - logs panel from Loki

## Demo Acceptance Criteria
- Running `system_error` increments error metrics and writes error logs.
- Running `slow_request` increases duration metrics.
- Dashboard panels update within 10 seconds.
