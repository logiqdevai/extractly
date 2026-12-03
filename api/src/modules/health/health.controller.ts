import { Controller, Get, HttpStatus, Query, Res } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { SkipThrottle } from '@nestjs/throttler';
import type { Response } from 'express';
import { ZodValidationPipe } from '@/shared/pipes/zod.validation.pipe';
import {
  HealthQuerySchema,
  type HealthQueryType,
} from './dto/health-query.schema';
import { HealthService } from './health.service';
import { HealthCheckStatus } from './interfaces/health.interface';

/** Public liveness/readiness probe; returns no user data. */
@ApiTags('Health')
@Controller('health')
@SkipThrottle()
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  @ApiOperation({
    summary: 'API health, or database health with ?postgres=true',
  })
  @ApiQuery({ name: 'postgres', required: false, type: Boolean })
  @ApiResponse({ status: 200, description: 'Healthy' })
  @ApiResponse({ status: 503, description: 'Database is down' })
  async getHealth(
    @Query(new ZodValidationPipe(HealthQuerySchema)) query: HealthQueryType,
    @Res() response: Response,
  ) {
    const result = await this.healthService.check(query);
    const statusCode =
      result.status === HealthCheckStatus.DOWN
        ? HttpStatus.SERVICE_UNAVAILABLE
        : HttpStatus.OK;
    response.status(statusCode).json(result);
  }
}
