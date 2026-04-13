import { Injectable, OnModuleInit } from '@nestjs/common';
import * as client from 'prom-client';

@Injectable()
export class MetricsService implements OnModuleInit {
  private register: client.Registry;

  public scenarioRunsTotal: client.Counter;
  public scenarioRunDuration: client.Histogram;
  public scenarioErrors: client.Counter;
  public activeScenarios: client.Gauge;

  onModuleInit() {
    this.register = new client.Registry();
    client.collectDefaultMetrics({ register: this.register });

    this.scenarioRunsTotal = new client.Counter({
      name: 'scenario_runs_total',
      help: 'Total number of scenario runs',
      labelNames: ['scenario', 'status'],
      registers: [this.register],
    });

    this.scenarioRunDuration = new client.Histogram({
      name: 'scenario_run_duration_seconds',
      help: 'Duration of scenario runs in seconds',
      labelNames: ['scenario'],
      buckets: [0.1, 0.5, 1, 2, 5, 10],
      registers: [this.register],
    });

    this.scenarioErrors = new client.Counter({
      name: 'scenario_errors_total',
      help: 'Total number of scenario errors',
      labelNames: ['scenario', 'error_type'],
      registers: [this.register],
    });

    this.activeScenarios = new client.Gauge({
      name: 'active_scenarios',
      help: 'Number of currently running scenarios',
      registers: [this.register],
    });
  }

  async getMetrics(): Promise<string> {
    return this.register.metrics();
  }

  getContentType(): string {
    return this.register.contentType;
  }
}
