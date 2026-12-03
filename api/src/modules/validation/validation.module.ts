import { Module } from '@nestjs/common';
import { PrismaModule } from '@/core/databases/prisma/prisma.module';
import { ValidationService } from './validation.service';

@Module({
  imports: [PrismaModule],
  providers: [ValidationService],
  exports: [ValidationService],
})
export class ValidationModule {}
