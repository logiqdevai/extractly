import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsString, IsUUID, MaxLength, MinLength } from 'class-validator';
import { trimString } from '@/shared/utils/dto.utils';

export class CreateBatchDto {
  @ApiProperty({ example: 'November 2026 Invoices' })
  @Transform(trimString)
  @IsString()
  @MinLength(1, { message: 'Batch name is required' })
  @MaxLength(120)
  name: string;

  @ApiProperty({
    description: 'Excel template that defines the columns to extract',
  })
  @IsUUID('all', { message: 'Choose a template' })
  template_id: string;
}
