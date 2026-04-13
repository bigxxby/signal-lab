# Skill: Add New Scenario

## When to use
When adding a new observability scenario to Signal Lab.

## Steps

1. **Define the scenario** in `apps/api/src/scenario/scenario.service.ts`:
   - Add entry to `SCENARIO_TYPES` array with `id`, `name`, `description`
   - Add `case` in `executeScenario()` switch

2. **Add observability signals**:
   - The scenario MUST call `this.metrics.scenarioRunsTotal.inc()` (handled by wrapper)
   - Add specific `logger.info/warn/error` calls within the scenario logic
   - For error scenarios: `throw new Error(...)` — the wrapper handles Sentry

3. **Update Grafana dashboard** if new metric types are introduced:
   - Edit `grafana/provisioning/dashboards/signal-lab.json`
   - Add panel with appropriate PromQL query

4. **Test**: Run the scenario via `POST /api/scenarios` with `{ "scenario": "your_id" }`

## Template

```typescript
case 'my_scenario':
  await this.sleep(100);
  logger.info('My scenario executing', { scenario, detail: 'context' });
  // ... scenario logic ...
  return;
```
