import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtGuard } from '@/shared/guards/jwt.guard';
import { CurrentUser } from '@/shared/decorators/current-user.decorator';
import { ZodValidationPipe } from '@/shared/pipes/zod.validation.pipe';
import { BatchesService } from './services/batches.service';
import { CreateBatchDto } from './dto/create-batch.dto';
import { ChangeBatchTemplateDto, UpdateBatchDto } from './dto/update-batch.dto';
import {
  BatchesQuerySchema,
  type BatchesQueryType,
} from './dto/batches-query.schema';
import {
  BatchDetailEntity,
  ValidationSummaryEntity,
} from './entities/batch.entity';

@ApiTags('Batches')
@ApiBearerAuth()
@Controller('batches')
@UseGuards(JwtGuard)
export class BatchesController {
  constructor(private readonly batchesService: BatchesService) {}

  @Get()
  @ApiOperation({ summary: 'List your batches with processing counts' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'search', required: false, type: String })
  findAll(
    @CurrentUser('id') userId: string,
    @Query(new ZodValidationPipe(BatchesQuerySchema)) query: BatchesQueryType,
  ) {
    return this.batchesService.findAll(userId, query);
  }

  @Post()
  @ApiOperation({ summary: 'Create a batch for a template' })
  @ApiResponse({ status: 201, type: BatchDetailEntity })
  create(@CurrentUser('id') userId: string, @Body() dto: CreateBatchDto) {
    return this.batchesService.create(userId, dto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a batch with its columns and counts' })
  @ApiResponse({ status: 200, type: BatchDetailEntity })
  findOne(
    @CurrentUser('id') userId: string,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.batchesService.findOne(userId, id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Rename a batch' })
  @ApiResponse({ status: 200, type: BatchDetailEntity })
  update(
    @CurrentUser('id') userId: string,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateBatchDto,
  ) {
    return this.batchesService.update(userId, id, dto);
  }

  @Post(':id/template')
  @ApiOperation({
    summary:
      'Use another template and re-run extraction from the stored page text',
  })
  @ApiResponse({ status: 201, type: BatchDetailEntity })
  changeTemplate(
    @CurrentUser('id') userId: string,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: ChangeBatchTemplateDto,
  ) {
    return this.batchesService.changeTemplate(userId, id, dto);
  }

  @Get(':id/validation')
  @ApiOperation({ summary: 'Validation summary used before export' })
  @ApiResponse({ status: 200, type: ValidationSummaryEntity })
  validation(
    @CurrentUser('id') userId: string,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.batchesService.validationSummary(userId, id);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Delete a batch with its documents, data and exports',
  })
  remove(
    @CurrentUser('id') userId: string,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.batchesService.remove(userId, id);
  }
}
