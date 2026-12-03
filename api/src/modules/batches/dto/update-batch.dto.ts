import { OmitType, PartialType, PickType } from '@nestjs/swagger';
import { CreateBatchDto } from './create-batch.dto';

/** Rename only; switching templates goes through the change-template endpoint because it reprocesses. */
export class UpdateBatchDto extends PartialType(
  OmitType(CreateBatchDto, ['template_id'] as const),
) {}

export class ChangeBatchTemplateDto extends PickType(CreateBatchDto, [
  'template_id',
] as const) {}
