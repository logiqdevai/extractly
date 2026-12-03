import {
  Controller,
  HttpCode,
  HttpStatus,
  MessageEvent,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
  Sse,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiProduces,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { SkipThrottle } from '@nestjs/throttler';
import type { Observable } from 'rxjs';
import { JwtGuard } from '@/shared/guards/jwt.guard';
import { CurrentUser } from '@/shared/decorators/current-user.decorator';
import { ZodValidationPipe } from '@/shared/pipes/zod.validation.pipe';
import type { AuthenticatedUser } from '@/shared/interfaces/authenticated-user.interface';
import {
  EventStreamQuerySchema,
  type EventStreamQueryType,
} from './dto/batches-query.schema';
import { BatchStreamAuthService } from './services/batch-stream-auth.service';
import { BatchEventsService } from './services/batch-events.service';
import { EventStreamTokenEntity } from './entities/batch.entity';

/**
 * Live updates over Server-Sent Events. The browser's EventSource cannot send an Authorization header,
 * so the app first gets a short-lived token scoped to one batch (with its normal login), then opens the stream.
 */
@ApiTags('Batch events (SSE)')
@Controller('batches/:id/events')
export class BatchEventsController {
  constructor(
    private readonly streamAuth: BatchStreamAuthService,
    private readonly events: BatchEventsService,
  ) {}

  @Post('token')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Get a short-lived token for the batch event stream',
  })
  @ApiResponse({ status: 200, type: EventStreamTokenEntity })
  token(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id', ParseUUIDPipe) batchId: string,
  ) {
    return this.streamAuth.issue(user, batchId);
  }

  @Sse()
  @SkipThrottle()
  @ApiProduces('text/event-stream')
  @ApiQuery({ name: 'token', required: true })
  @ApiOperation({
    summary:
      'Event stream: document status, batch progress, batch completed, export ready',
  })
  async stream(
    @Param('id', ParseUUIDPipe) batchId: string,
    @Query(new ZodValidationPipe(EventStreamQuerySchema))
    query: EventStreamQueryType,
  ): Promise<Observable<MessageEvent>> {
    const userId = await this.streamAuth.verify(query.token, batchId);
    return this.events.stream(userId, batchId);
  }
}
