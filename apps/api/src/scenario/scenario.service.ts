import { Injectable } from '@nestjs/common';
import * as Sentry from '@sentry/node';
import { PrismaService } from '../prisma/prisma.service';
import { MetricsService } from '../metrics/metrics.service';
import { logger } from '../common/logger';
import { RunScenarioDto } from './dto/run-scenario.dto';

const SCENARIO_TYPES = [
  {
    id: 'success',
    name: 'Success',
    description: 'A scenario that completes successfully with metrics',
  },
  {
    id: 'slow_request',
    name: 'Slow Request',
    description: 'Simulates a slow API call (2-5s delay)',
  },
  {
    id: 'system_error',
    name: 'System Error',
    description: 'Triggers a system error captured by Sentry',
  },
  {
    id: 'validation_error',
    name: 'Validation Error',
    description: 'Triggers a validation error with structured logging',
  },
  {
    id: 'high_load',
    name: 'High Load',
    description: 'Simulates high load with multiple concurrent operations',
  },
];

@Injectable()
export class ScenarioService {
  constructor(
    private prisma: PrismaService,
    private metrics: MetricsService,
  ) {}

  listScenarioTypes() {
    return SCENARIO_TYPES;
  }

  async listRuns() {
    return this.prisma.scenarioRun.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }

  async getRun(id: string) {
    return this.prisma.scenarioRun.findUnique({ where: { id } });
  }

  async run(dto: RunScenarioDto) {
    const startTime = Date.now();
    this.metrics.activeScenarios.inc();

    const run = await this.prisma.scenarioRun.create({
      data: {
        scenario: dto.scenario,
        status: 'running',
        metadata: dto.params || {},
      },
    });

    logger.info('Scenario started', {
      scenarioId: run.id,
      scenario: dto.scenario,
    });

    try {
      await this.executeScenario(dto.scenario, dto.params);
      const duration = Date.now() - startTime;

      const updated = await this.prisma.scenarioRun.update({
        where: { id: run.id },
        data: { status: 'completed', duration },
      });

      this.metrics.scenarioRunsTotal.inc({
        scenario: dto.scenario,
        status: 'success',
      });
      this.metrics.scenarioRunDuration.observe(
        { scenario: dto.scenario },
        duration / 1000,
      );

      logger.info('Scenario completed', {
        scenarioId: run.id,
        scenario: dto.scenario,
        duration,
      });

      return updated;
    } catch (error) {
      const duration = Date.now() - startTime;
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';

      const updated = await this.prisma.scenarioRun.update({
        where: { id: run.id },
        data: { status: 'failed', duration, error: errorMessage },
      });

      this.metrics.scenarioRunsTotal.inc({
        scenario: dto.scenario,
        status: 'error',
      });
      this.metrics.scenarioErrors.inc({
        scenario: dto.scenario,
        error_type: error.constructor?.name || 'UnknownError',
      });

      logger.error('Scenario failed', {
        scenarioId: run.id,
        scenario: dto.scenario,
        error: errorMessage,
        duration,
      });

      // Report to Sentry
      Sentry.captureException(error, {
        tags: { scenario: dto.scenario },
        extra: { scenarioId: run.id, params: dto.params },
      });

      return updated;
    } finally {
      this.metrics.activeScenarios.dec();
    }
  }

  private async executeScenario(
    scenario: string,
    params?: Record<string, any>,
  ) {
    switch (scenario) {
      case 'success':
        await this.sleep(200 + Math.random() * 300);
        return;

      case 'slow_request':
        const delay = 2000 + Math.random() * 3000;
        logger.warn('Slow request detected', { scenario, delay });
        await this.sleep(delay);
        return;

      case 'system_error':
        await this.sleep(100);
        throw new Error(
          `System error in scenario: database connection timeout after 30s`,
        );

      case 'validation_error':
        await this.sleep(50);
        logger.warn('Validation failed', {
          scenario,
          fields: ['email', 'name'],
          reason: 'Invalid input data',
        });
        throw new Error('Validation error: invalid input data for fields: email, name');

      case 'high_load':
        const concurrency = params?.concurrency || 5;
        const promises = Array.from({ length: concurrency }, (_, i) =>
          this.sleep(100 + Math.random() * 500).then(() => {
            logger.info('High load task completed', { taskIndex: i });
          }),
        );
        await Promise.all(promises);
        return;

      default:
        throw new Error(`Unknown scenario: ${scenario}`);
    }
  }

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
