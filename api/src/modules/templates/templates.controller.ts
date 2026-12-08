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
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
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
import { CurrentUser } from '@/shared/decorators/current-user.decorator';
import { ZodValidationPipe } from '@/shared/pipes/zod.validation.pipe';
import { MB } from '@/shared/config/app-config';
import { memoryUploadOptions } from '@/shared/utils/files/upload-options.utils';
import {
  RateLimit,
  RateLimitGroups,
} from '@/shared/throttling/rate-limit.decorator';
import { TemplatesService } from './templates.service';
import { CreateTemplateDto } from './dto/create-template.dto';
import { UpdateTemplateDto } from './dto/update-template.dto';
import {
  ColumnSuggestionQuerySchema,
  type ColumnSuggestionQueryType,
  TemplatesQuerySchema,
  type TemplatesQueryType,
} from './dto/templates-query.schema';
import {
  ColumnSuggestionEntity,
  TemplateDraftEntity,
  TemplateEntity,
} from './entities/template.entity';

const TEMPLATE_IMPORT_MAX_BYTES = 5 * MB;

@ApiTags('Templates')
@ApiBearerAuth()
@Controller('templates')
@UseGuards(JwtGuard)
export class TemplatesController {
  constructor(private readonly templatesService: TemplatesService) {}

  @Get()
  @ApiOperation({ summary: 'List your Excel templates' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'search', required: false, type: String })
  findAll(
    @CurrentUser('id') userId: string,
    @Query(new ZodValidationPipe(TemplatesQuerySchema))
    query: TemplatesQueryType,
  ) {
    return this.templatesService.findAll(userId, query);
  }

  @Get('column-suggestion')
  @ApiOperation({
    summary:
      'Suggest a type and meaning for a column name (e.g. "ΑΦΜ" → VAT number)',
  })
  @ApiQuery({ name: 'name', required: true, type: String })
  @ApiResponse({ status: 200, type: ColumnSuggestionEntity })
  suggest(
    @Query(new ZodValidationPipe(ColumnSuggestionQuerySchema))
    query: ColumnSuggestionQueryType,
  ) {
    return this.templatesService.suggest(query.name);
  }

  @Post('import')
  @HttpCode(HttpStatus.OK)
  @RateLimit(RateLimitGroups.UPLOAD)
  @UseInterceptors(
    FileInterceptor('file', memoryUploadOptions(TEMPLATE_IMPORT_MAX_BYTES, 1)),
  )
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: { file: { type: 'string', format: 'binary' } },
    },
  })
  @ApiOperation({
    summary:
      'Read the columns of an existing Excel/CSV file (not saved; review, then create)',
  })
  @ApiResponse({ status: 200, type: TemplateDraftEntity })
  import(@UploadedFile() file: Express.Multer.File | undefined) {
    if (!file)
      throw new BadRequestException('Choose an Excel or CSV file to import.');
    return this.templatesService.importFromFile(file);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a template' })
  @ApiResponse({ status: 200, type: TemplateEntity })
  findOne(
    @CurrentUser('id') userId: string,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.templatesService.findOne(userId, id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a template' })
  @ApiResponse({ status: 201, type: TemplateEntity })
  create(@CurrentUser('id') userId: string, @Body() dto: CreateTemplateDto) {
    return this.templatesService.create(userId, dto);
  }

  @Post(':id/duplicate')
  @ApiOperation({
    summary: 'Duplicate a template (same columns, saved as "<name> (copy)")',
  })
  @ApiResponse({ status: 201, type: TemplateEntity })
  duplicate(
    @CurrentUser('id') userId: string,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.templatesService.duplicate(userId, id);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Update a template (columns are replaced in the given order)',
  })
  @ApiResponse({ status: 200, type: TemplateEntity })
  update(
    @CurrentUser('id') userId: string,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateTemplateDto,
  ) {
    return this.templatesService.update(userId, id, dto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Delete a template (existing batches keep their columns)',
  })
  remove(
    @CurrentUser('id') userId: string,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.templatesService.remove(userId, id);
  }
}
