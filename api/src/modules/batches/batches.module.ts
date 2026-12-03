import { Module } from '@nestjs/common';
import { PrismaModule } from '@/core/databases/prisma/prisma.module';
import { CreateJwtServiceModule } from '@/shared/utils/jwt/jwt.module';
import { AuthModule } from '@/modules/auth/auth.module';
import { TemplatesModule } from '@/modules/templates/templates.module';
import { BatchesController } from './batches.controller';
import { BatchEventsController } from './batch-events.controller';
import { BatchesService } from './services/batches.service';
import { BatchStatsService } from './services/batch-stats.service';
import { BatchEventsService } from './services/batch-events.service';
import { BatchStreamAuthService } from './services/batch-stream-auth.service';

@Module({
  imports: [PrismaModule, CreateJwtServiceModule, AuthModule, TemplatesModule],
  controllers: [BatchesController, BatchEventsController],
  providers: [
    BatchesService,
    BatchStatsService,
    BatchEventsService,
    BatchStreamAuthService,
  ],
  exports: [BatchesService, BatchStatsService, BatchEventsService],
})
export class BatchesModule {}
