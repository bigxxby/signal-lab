# Signal Lab Evaluation Rubric

Total: 100 points

## 1) Engineering Delivery (35)
- 10: `docker compose up -d` brings up full stack reliably.
- 10: Frontend and backend implement required stack and flows.
- 8: Prisma schema + migration quality and data persistence.
- 7: Clean architecture and maintainable code structure.

## 2) Observability Quality (30)
- 10: Prometheus metrics are meaningful and correctly instrumented.
- 8: Structured logs are emitted and queryable through Loki/Grafana.
- 6: Sentry captures error scenarios with useful context.
- 6: Dashboard readability and relevance for demo scenarios.

## 3) Cursor AI Layer (25)
- 7: Rules enforce stack and coding guardrails.
- 7: Skills are actionable, scoped, and reusable.
- 5: Commands improve day-to-day workflows.
- 6: Hooks provide practical automation checks.

## 4) Context Economy / Orchestrator (10)
- 5: Task decomposition quality and atomicity.
- 3: Tiering model for small-model delegation.
- 2: Verification checkpoints and deterministic execution flow.

## Automatic Penalties
- Required stack element substituted without strong justification: up to -15.
- Demo cannot be reproduced in 15 minutes: up to -20.
- Missing orchestrator skill: -10.
