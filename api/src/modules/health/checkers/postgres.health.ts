import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/core/databases/prisma/prisma.service';
import {
  type HealthCheckResult,
  HealthCheckStatus,
} from '../interfaces/health.interface';

@Injectable()
export class PostgresHealthChecker {
  constructor(private readonly prisma: PrismaService) {}

  async check(): Promise<HealthCheckResult> {
    const startedAt = Date.now();
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return { status: HealthCheckStatus.OK, ms: Date.now() - startedAt };
    } catch {
      return {
        status: HealthCheckStatus.DOWN,
        ms: Date.now() - startedAt,
        message: 'Database is not reachable',
      };
    }
  }
}
