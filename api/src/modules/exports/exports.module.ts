import { Module } from '@nestjs/common';
import { PrismaModule } from '@/core/databases/prisma/prisma.module';
import { BatchesModule } from '@/modules/batches/batches.module';
import { ExportsController } from './exports.controller';
import { ExportsService } from './exports.service';

@Module({
  imports: [PrismaModule, BatchesModule],
  controllers: [ExportsController],
  providers: [ExportsService],
})
export class ExportsModule {}
