import {
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
  Res,
  StreamableFile,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiProduces,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import type { Response } from 'express';
import { JwtGuard } from '@/shared/guards/jwt.guard';
import { CurrentUser } from '@/shared/decorators/current-user.decorator';
import { ZodValidationPipe } from '@/shared/pipes/zod.validation.pipe';
import { ExportsService } from './exports.service';
import {
  ExportsQuerySchema,
  type ExportsQueryType,
} from './dto/exports-query.schema';

const XLSX_MIME =
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

function contentDisposition(fileName: string): string {
  const ascii = fileName.replace(/[^\x20-\x7e]/g, '_').replace(/"/g, "'");
  return `attachment; filename="${ascii}"; filename*=UTF-8''${encodeURIComponent(fileName)}`;
}

@ApiTags('Exports')
@ApiBearerAuth()
@Controller()
@UseGuards(JwtGuard)
export class ExportsController {
  constructor(private readonly exportsService: ExportsService) {}

  @Post('batches/:batchId/exports')
  @ApiOperation({
    summary: 'Export the approved records (validates first, stores a snapshot)',
  })
  create(
    @CurrentUser('id') userId: string,
    @Param('batchId', ParseUUIDPipe) batchId: string,
  ) {
    return this.exportsService.create(userId, batchId);
  }

  @Get('batches/:batchId/exports')
  @ApiOperation({ summary: 'Export history of a batch' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  findForBatch(
    @CurrentUser('id') userId: string,
    @Param('batchId', ParseUUIDPipe) batchId: string,
    @Query(new ZodValidationPipe(ExportsQuerySchema)) query: ExportsQueryType,
  ) {
    return this.exportsService.findForBatch(userId, batchId, query);
  }

  @Get('exports')
  @ApiOperation({ summary: 'All your exports' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  findAll(
    @CurrentUser('id') userId: string,
    @Query(new ZodValidationPipe(ExportsQuerySchema)) query: ExportsQueryType,
  ) {
    return this.exportsService.findAll(userId, query);
  }

  @Get('exports/:id/download')
  @ApiProduces(XLSX_MIME)
  @ApiOperation({
    summary: 'Download an export as .xlsx (generated again from its snapshot)',
  })
  async download(
    @CurrentUser('id') userId: string,
    @Param('id', ParseUUIDPipe) id: string,
    @Res({ passthrough: true }) response: Response,
  ): Promise<StreamableFile> {
    const { file_name: fileName, buffer } = await this.exportsService.download(
      userId,
      id,
    );
    response.set({
      'Content-Type': XLSX_MIME,
      'Content-Disposition': contentDisposition(fileName),
      'Cache-Control': 'no-store',
    });
    return new StreamableFile(buffer);
  }
}
