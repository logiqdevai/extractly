import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ColumnSemantic, ColumnType, DateFormat } from 'generated/prisma';

export class TemplateColumnEntity {
  @ApiProperty() id: string;
  @ApiProperty() position: number;
  @ApiProperty() name: string;
  @ApiProperty({ enum: ColumnType }) type: ColumnType;
  @ApiProperty({ enum: ColumnSemantic }) semantic: ColumnSemantic;
  @ApiProperty() required: boolean;
  @ApiPropertyOptional({ nullable: true }) description: string | null;
}

export class TemplateEntity {
  @ApiProperty() id: string;
  @ApiProperty() name: string;
  @ApiPropertyOptional({ nullable: true }) description: string | null;
  @ApiProperty({ enum: DateFormat }) date_format: DateFormat;
  @ApiProperty() created_at: Date;
  @ApiProperty() updated_at: Date;
  @ApiProperty() batch_count: number;
  @ApiProperty({ type: [TemplateColumnEntity] })
  columns: TemplateColumnEntity[];
}

export class TemplateDraftColumnEntity {
  @ApiProperty() name: string;
  @ApiProperty({ enum: ColumnType }) type: ColumnType;
  @ApiProperty({ enum: ColumnSemantic }) semantic: ColumnSemantic;
  @ApiProperty() required: boolean;
  @ApiPropertyOptional({ nullable: true }) description: string | null;
}

export class TemplateDraftEntity {
  @ApiProperty() name: string;
  @ApiPropertyOptional({ nullable: true }) sheet_name: string | null;
  @ApiProperty({ type: [TemplateDraftColumnEntity] })
  columns: TemplateDraftColumnEntity[];
  @ApiProperty({ type: [String] }) warnings: string[];
}

export class ColumnSuggestionEntity {
  @ApiProperty({ enum: ColumnSemantic }) semantic: ColumnSemantic;
  @ApiProperty({ enum: ColumnType }) type: ColumnType;
  @ApiProperty() description: string;
}
