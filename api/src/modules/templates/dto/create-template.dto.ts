import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  MinLength,
  ValidateNested,
} from 'class-validator';
import { ColumnSemantic, ColumnType, DateFormat } from 'generated/prisma';
import { trimString } from '@/shared/utils/dto.utils';

export class TemplateColumnDto {
  @ApiPropertyOptional({
    description: 'Existing column id (keep it when editing a template)',
  })
  @IsOptional()
  @IsUUID()
  id?: string;

  @ApiProperty({ example: 'VAT Number' })
  @Transform(trimString)
  @IsString()
  @MinLength(1, { message: 'Every column needs a name' })
  @MaxLength(100)
  name: string;

  @ApiProperty({ enum: ColumnType, example: ColumnType.TEXT })
  @IsEnum(ColumnType)
  type: ColumnType;

  @ApiPropertyOptional({
    enum: ColumnSemantic,
    default: ColumnSemantic.GENERIC,
  })
  @IsOptional()
  @IsEnum(ColumnSemantic)
  semantic?: ColumnSemantic;

  @ApiProperty({ default: false })
  @IsBoolean()
  required: boolean;

  @ApiPropertyOptional({
    description: 'Instruction for the AI',
    example: "Supplier's VAT number (ΑΦΜ)",
  })
  @IsOptional()
  @Transform(trimString)
  @IsString()
  @MaxLength(500)
  description?: string | null;
}

export class CreateTemplateDto {
  @ApiProperty({ example: 'Purchase invoices' })
  @Transform(trimString)
  @IsString()
  @MinLength(1, { message: 'Template name is required' })
  @MaxLength(120)
  name: string;

  @ApiPropertyOptional()
  @IsOptional()
  @Transform(trimString)
  @IsString()
  @MaxLength(500)
  description?: string | null;

  @ApiPropertyOptional({ enum: DateFormat, default: DateFormat.DD_MM_YYYY })
  @IsOptional()
  @IsEnum(DateFormat)
  date_format?: DateFormat;

  @ApiProperty({ type: [TemplateColumnDto] })
  @IsArray()
  @ArrayMinSize(1, { message: 'Add at least one column' })
  @ArrayMaxSize(80, { message: 'A template can have at most 80 columns' })
  @ValidateNested({ each: true })
  @Type(() => TemplateColumnDto)
  columns: TemplateColumnDto[];
}
