import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ColumnSemantic, ColumnType, DateFormat } from 'generated/prisma';

export class BatchCountsEntity {
  @ApiProperty() total: number;
  @ApiProperty() uploaded: number;
  @ApiProperty() processing: number;
  @ApiProperty() completed: number;
  @ApiProperty() needs_review: number;
  @ApiProperty() failed: number;
  @ApiProperty() processed: number;
  @ApiProperty() approved: number;
  @ApiProperty() duplicates: number;
  @ApiProperty() with_errors: number;
  @ApiProperty({ description: 'Data rows in all documents' }) records: number;
  @ApiProperty({ description: 'Data rows in approved documents' })
  approved_records: number;
}

export class BatchColumnEntity {
  @ApiProperty() key: string;
  @ApiProperty() name: string;
  @ApiProperty({ enum: ColumnType }) type: ColumnType;
  @ApiProperty({ enum: ColumnSemantic }) semantic: ColumnSemantic;
  @ApiProperty() required: boolean;
  @ApiPropertyOptional({ nullable: true }) description: string | null;
  @ApiProperty() position: number;
}

export class BatchSummaryEntity {
  @ApiProperty() id: string;
  @ApiProperty() name: string;
  @ApiPropertyOptional({ nullable: true }) template_id: string | null;
  @ApiProperty() template_name: string;
  @ApiProperty({ enum: DateFormat }) date_format: DateFormat;
  @ApiPropertyOptional({ nullable: true }) processing_completed_at: Date | null;
  @ApiProperty() created_at: Date;
  @ApiProperty() updated_at: Date;
  @ApiProperty({ type: BatchCountsEntity }) counts: BatchCountsEntity;
  @ApiProperty() export_count: number;
  @ApiPropertyOptional({ nullable: true }) last_exported_at: Date | null;
}

export class BatchDetailEntity extends BatchSummaryEntity {
  @ApiProperty({ type: [BatchColumnEntity] }) columns: BatchColumnEntity[];
}

export class ValidationSummaryEntity {
  @ApiProperty({ type: BatchCountsEntity }) counts: BatchCountsEntity;
  @ApiProperty() ready_to_approve: number;
  @ApiProperty() unapproved_with_errors: number;
  @ApiProperty({ type: 'object', additionalProperties: { type: 'number' } })
  issues_by_code: Record<string, number>;
  @ApiProperty() can_export: boolean;
}

export class EventStreamTokenEntity {
  @ApiProperty() token: string;
  @ApiProperty({ description: 'Seconds until the token expires' })
  expires_in: number;
}
