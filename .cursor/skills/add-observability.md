# Skill: Add Observability to a Feature

## When to use
When adding metrics, logging, or error tracking to any new or existing feature.

## Metrics (Prometheus)

1. Define metric in `apps/api/src/metrics/metrics.service.ts`:
```typescript
this.myMetric = new client.Counter({
  name: 'my_metric_total',
  help: 'Description',
  labelNames: ['label1'],
  registers: [this.register],
});
```

2. Expose as public property on `MetricsService`
3. Inject `MetricsService` and call `.inc()` / `.observe()` in your service

## Logging (Winston → Loki)

```typescript
import { logger } from '../common/logger';

logger.info('Event description', { key: 'value', contextId: id });
logger.warn('Warning', { detail: 'info' });
logger.error('Error occurred', { error: err.message, stack: err.stack });
```

## Error Tracking (Sentry)

```typescript
import * as Sentry from '@sentry/node';

Sentry.captureException(error, {
  tags: { feature: 'my-feature' },
  extra: { contextId: id },
});
```

## Grafana Dashboard
- Add panel to `grafana/provisioning/dashboards/signal-lab.json`
- Use appropriate visualization: timeseries for rates, stat for gauges, logs for Loki
