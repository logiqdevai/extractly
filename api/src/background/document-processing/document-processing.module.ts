import { Module } from '@nestjs/common';
import { PrismaModule } from '@/core/databases/prisma/prisma.module';
import { OpenAiModule } from '@/integrations/openai/openai.module';
import { BatchesModule } from '@/modules/batches/batches.module';
import { ValidationModule } from '@/modules/validation/validation.module';
import { DocumentProcessingWorker } from './document-processing.worker';
import { DocumentProcessorService } from './services/document-processor.service';
import { TextExtractionService } from './services/text-extraction.service';
import { AiExtractionService } from './services/ai-extraction.service';

@Module({
  imports: [PrismaModule, OpenAiModule, BatchesModule, ValidationModule],
  providers: [
    DocumentProcessingWorker,
    DocumentProcessorService,
    TextExtractionService,
    AiExtractionService,
  ],
  exports: [DocumentProcessingWorker],
})
export class DocumentProcessingModule {}
