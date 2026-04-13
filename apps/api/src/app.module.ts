import { Module } from '@nestjs/common';
import { ScenarioModule } from './scenario/scenario.module';
import { PrismaModule } from './prisma/prisma.module';
import { MetricsModule } from './metrics/metrics.module';
import { HealthController } from './health.controller';

@Module({
  imports: [PrismaModule, MetricsModule, ScenarioModule],
  controllers: [HealthController],
})
export class AppModule {}
