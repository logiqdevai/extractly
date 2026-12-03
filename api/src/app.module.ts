import { Module } from '@nestjs/common';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ScheduleModule } from '@nestjs/schedule';
import { ConfigModule } from './shared/config/env/env.module';
import { ThrottlingModule } from './shared/throttling/throttling.module';
import { PrismaModule } from './core/databases/prisma/prisma.module';
import { FileBufferModule } from './core/file-buffers/file-buffer.module';
import { AuthModule } from './modules/auth/auth.module';
import { HealthModule } from './modules/health/health.module';
import { TemplatesModule } from './modules/templates/templates.module';
import { BatchesModule } from './modules/batches/batches.module';
import { DocumentsModule } from './modules/documents/documents.module';
import { ExportsModule } from './modules/exports/exports.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { ValidationModule } from './modules/validation/validation.module';
import { DocumentProcessingModule } from './background/document-processing/document-processing.module';

@Module({
  imports: [
    ConfigModule,
    EventEmitterModule.forRoot(),
    ScheduleModule.forRoot(),
    ThrottlingModule,
    PrismaModule,
    FileBufferModule,
    AuthModule,
    HealthModule,
    TemplatesModule,
    BatchesModule,
    DocumentsModule,
    ExportsModule,
    DashboardModule,
    ValidationModule,
    DocumentProcessingModule,
  ],
})
export class AppModule {}
