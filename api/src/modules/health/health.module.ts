import { Module } from '@nestjs/common';
import { PostgresHealthChecker } from './checkers/postgres.health';
import { HealthController } from './health.controller';
import { HealthService } from './health.service';

@Module({
  controllers: [HealthController],
  providers: [HealthService, PostgresHealthChecker],
})
export class HealthModule {}
