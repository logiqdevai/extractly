import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MulterModule } from '@nestjs/platform-express';
import { PrismaModule } from '@/core/databases/prisma/prisma.module';
import { type AppConfigService, MB } from '@/shared/config/app-config';
import { memoryUploadOptions } from '@/shared/utils/files/upload-options.utils';
import { BatchesModule } from '@/modules/batches/batches.module';
import { ValidationModule } from '@/modules/validation/validation.module';
import { DocumentsController } from './documents.controller';
import { DocumentsService } from './documents.service';

@Module({
  imports: [
    PrismaModule,
    BatchesModule,
    ValidationModule,
    // Uploads stay in memory only; size and count limits come from the environment.
    MulterModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: AppConfigService) =>
        memoryUploadOptions(
          config.get('UPLOAD_MAX_FILE_SIZE_MB', { infer: true }) * MB,
          config.get('UPLOAD_MAX_FILES_PER_REQUEST', { infer: true }),
        ),
    }),
  ],
  controllers: [DocumentsController],
  providers: [DocumentsService],
})
export class DocumentsModule {}
