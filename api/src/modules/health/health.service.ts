import { Injectable } from '@nestjs/common';
import { PostgresHealthChecker } from './checkers/postgres.health';
import type { HealthQueryType } from './dto/health-query.schema';
import {
  HealthCheckStatus,
  type HealthResponse,
  HealthServiceName,
} from './interfaces/health.interface';

@Injectable()
export class HealthService {
  private readonly startedAt = Date.now();

  constructor(private readonly postgresHealthChecker: PostgresHealthChecker) {}

  async check(query: HealthQueryType): Promise<HealthResponse> {
    const timestamp = new Date().toISOString();
    if (query.postgres) {
      const result = await this.postgresHealthChecker.check();
      return { service: HealthServiceName.POSTGRES, timestamp, ...result };
    }
    return {
      service: HealthServiceName.API,
      status: HealthCheckStatus.OK,
      timestamp,
      uptime_ms: Date.now() - this.startedAt,
    };
  }
}
