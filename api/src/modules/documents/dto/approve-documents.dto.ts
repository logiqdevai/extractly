import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  ArrayMaxSize,
  IsArray,
  IsEnum,
  IsOptional,
  IsUUID,
} from 'class-validator';

export const ApproveScopes = {
  /** Every document that is Completed (no issues at all). */
  READY: 'ready',
  /** Every processed document without validation errors (warnings were reviewed). */
  NO_ERRORS: 'no_errors',
  /** Only the given documents. */
  SELECTED: 'selected',
} as const;

export type ApproveScope = (typeof ApproveScopes)[keyof typeof ApproveScopes];

export class ApproveDocumentsDto {
  @ApiProperty({ enum: Object.values(ApproveScopes) })
  @IsEnum(ApproveScopes)
  scope: ApproveScope;

  @ApiPropertyOptional({
    type: [String],
    description: 'Required when scope is "selected"',
  })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(500)
  @IsUUID('all', { each: true })
  document_ids?: string[];
}
