import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UploadedFile,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtGuard } from '@/shared/guards/jwt.guard';
import { UploadSizeGuard } from '@/shared/guards/upload-size.guard';
import { CurrentUser } from '@/shared/decorators/current-user.decorator';
import { ZodValidationPipe } from '@/shared/pipes/zod.validation.pipe';
import {
  RateLimit,
  RateLimitGroups,
} from '@/shared/throttling/rate-limit.decorator';
import { DocumentsService } from './documents.service';
import {
  DocumentsQuerySchema,
  type DocumentsQueryType,
  HistoryQuerySchema,
  RecordsQuerySchema,
  type RecordsQueryType,
  type HistoryQueryType,
} from './dto/documents-query.schema';
import { UpdateFieldDto } from './dto/update-field.dto';
import { ApproveDocumentsDto } from './dto/approve-documents.dto';

const DOCUMENT_UPLOAD_FIELD = 'files';

const filesBody = {
  schema: {
    type: 'object',
    properties: {
      [DOCUMENT_UPLOAD_FIELD]: {
        type: 'array',
        items: { type: 'string', format: 'binary' },
      },
    },
  },
};

@ApiTags('Documents')
@ApiBearerAuth()
@Controller()
@UseGuards(JwtGuard)
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Get('documents/upload-limits')
  @ApiOperation({ summary: 'Upload limits and accepted file types' })
  uploadLimits() {
    return this.documentsService.uploadLimits();
  }

  @Post('batches/:batchId/documents')
  @RateLimit(RateLimitGroups.UPLOAD)
  @UseGuards(UploadSizeGuard)
  @UseInterceptors(FilesInterceptor(DOCUMENT_UPLOAD_FIELD))
  @ApiConsumes('multipart/form-data')
  @ApiBody(filesBody)
  @ApiOperation({
    summary:
      'Upload documents (PDF, JPG, PNG, WEBP, XLS, XLSX, CSV); processing runs in the background',
  })
  @ApiResponse({
    status: 201,
    description: 'One result per file, in upload order',
  })
  @ApiResponse({
    status: 503,
    description:
      'Server memory budget for pending files is full; try again shortly',
  })
  upload(
    @CurrentUser('id') userId: string,
    @Param('batchId', ParseUUIDPipe) batchId: string,
    @UploadedFiles() files: Express.Multer.File[] | undefined,
  ) {
    return this.documentsService.upload(userId, batchId, files ?? []);
  }

  @Get('batches/:batchId/documents')
  @ApiOperation({
    summary:
      'Documents of a batch with extracted values and issues (paginated, filterable)',
  })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'search', required: false, type: String })
  @ApiQuery({
    name: 'filter',
    required: false,
    enum: [
      'all',
      'needs_review',
      'missing',
      'low_confidence',
      'errors',
      'duplicates',
      'failed',
      'processing',
      'ready',
      'approved',
      'not_approved',
    ],
  })
  findAll(
    @CurrentUser('id') userId: string,
    @Param('batchId', ParseUUIDPipe) batchId: string,
    @Query(new ZodValidationPipe(DocumentsQuerySchema))
    query: DocumentsQueryType,
  ) {
    return this.documentsService.findAll(userId, batchId, query);
  }

  @Post('batches/:batchId/approve')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Approve many documents (only those without validation errors)',
  })
  approveMany(
    @CurrentUser('id') userId: string,
    @Param('batchId', ParseUUIDPipe) batchId: string,
    @Body() dto: ApproveDocumentsDto,
  ) {
    return this.documentsService.approveMany(userId, batchId, dto);
  }

  @Get('documents/:id')
  @ApiOperation({
    summary:
      'A document (file) with its file-level issues and the stored text of each page',
  })
  findOne(
    @CurrentUser('id') userId: string,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.documentsService.findOne(userId, id);
  }

  @Get('documents/:id/history')
  @ApiOperation({ summary: 'Change history of the extracted values' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  history(
    @CurrentUser('id') userId: string,
    @Param('id', ParseUUIDPipe) id: string,
    @Query(new ZodValidationPipe(HistoryQuerySchema)) query: HistoryQueryType,
  ) {
    return this.documentsService.history(userId, id, query);
  }

  @Get('documents/:id/records')
  @ApiOperation({
    summary: 'The data rows of a document, with their values and issues',
  })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({
    name: 'filter',
    required: false,
    enum: ['all', 'issues', 'errors'],
  })
  findRecords(
    @CurrentUser('id') userId: string,
    @Param('id', ParseUUIDPipe) id: string,
    @Query(new ZodValidationPipe(RecordsQuerySchema)) query: RecordsQueryType,
  ) {
    return this.documentsService.findRecords(userId, id, query);
  }

  @Patch('documents/:id/records/:recordId/fields/:columnKey')
  @ApiOperation({ summary: 'Correct an extracted value of one row' })
  updateField(
    @CurrentUser('id') userId: string,
    @Param('id', ParseUUIDPipe) id: string,
    @Param('recordId', ParseUUIDPipe) recordId: string,
    @Param('columnKey', ParseUUIDPipe) columnKey: string,
    @Body() dto: UpdateFieldDto,
  ) {
    return this.documentsService.updateField(
      userId,
      id,
      recordId,
      columnKey,
      dto,
    );
  }

  @Delete('documents/:id/records/:recordId')
  @ApiOperation({ summary: 'Remove one row from a document' })
  removeRecord(
    @CurrentUser('id') userId: string,
    @Param('id', ParseUUIDPipe) id: string,
    @Param('recordId', ParseUUIDPipe) recordId: string,
  ) {
    return this.documentsService.removeRecord(userId, id, recordId);
  }

  @Post('documents/:id/approve')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Approve a document for export' })
  approve(
    @CurrentUser('id') userId: string,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.documentsService.approve(userId, id);
  }

  @Post('documents/:id/unapprove')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Remove the approval' })
  unapprove(
    @CurrentUser('id') userId: string,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.documentsService.unapprove(userId, id);
  }

  @Post('documents/:id/retry')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary:
      'Retry a failed document (409 FILE_REQUIRED when the file must be uploaded again)',
  })
  retry(
    @CurrentUser('id') userId: string,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.documentsService.retry(userId, id);
  }

  @Post('documents/:id/reextract')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Run AI extraction again from the stored page text',
  })
  reextract(
    @CurrentUser('id') userId: string,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.documentsService.reextract(userId, id);
  }

  @Post('documents/:id/file')
  @HttpCode(HttpStatus.OK)
  @RateLimit(RateLimitGroups.UPLOAD)
  @UseGuards(UploadSizeGuard)
  @UseInterceptors(FileInterceptor('file'))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: { file: { type: 'string', format: 'binary' } },
    },
  })
  @ApiOperation({
    summary:
      'Upload the original file again to re-run OCR (must be the same file)',
  })
  reupload(
    @CurrentUser('id') userId: string,
    @Param('id', ParseUUIDPipe) id: string,
    @UploadedFile() file: Express.Multer.File | undefined,
  ) {
    if (!file)
      throw new BadRequestException('Choose the original file to upload.');
    return this.documentsService.reupload(userId, id, file);
  }

  @Delete('documents/:id')
  @ApiOperation({ summary: 'Delete a document and its data' })
  remove(
    @CurrentUser('id') userId: string,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.documentsService.remove(userId, id);
  }
}
