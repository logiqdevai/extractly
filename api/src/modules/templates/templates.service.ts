import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ColumnSemantic, Prisma } from 'generated/prisma';
import { PrismaService } from '@/core/databases/prisma/prisma.service';
import {
  buildPagination,
  type Paginated,
  paginationArgs,
} from '@/shared/utils/pagination.utils';
import {
  detectFileType,
  SPREADSHEET_FILE_TYPES,
} from '@/shared/utils/files/file-type.utils';
import {
  suggestColumn,
  type ColumnSuggestion,
} from '@/shared/utils/values/column-detection.utils';
import {
  CreateTemplateDto,
  TemplateColumnDto,
} from './dto/create-template.dto';
import { UpdateTemplateDto } from './dto/update-template.dto';
import type { TemplatesQueryType } from './dto/templates-query.schema';
import type {
  TemplateDraft,
  TemplateView,
} from './interfaces/templates.interface';
import { readTemplateFromSpreadsheet } from './utils/template-import.utils';

/** Matches the @MaxLength on CreateTemplateDto.name. */
const TEMPLATE_NAME_MAX = 120;

const templateInclude = {
  columns: { orderBy: { position: 'asc' } },
  _count: { select: { batches: true } },
} satisfies Prisma.TemplateInclude;

type TemplateWithColumns = Prisma.TemplateGetPayload<{
  include: typeof templateInclude;
}>;

@Injectable()
export class TemplatesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(
    userId: string,
    query: TemplatesQueryType,
  ): Promise<Paginated<TemplateView>> {
    const where: Prisma.TemplateWhereInput = {
      user_id: userId,
      ...(query.search && {
        name: { contains: query.search, mode: 'insensitive' },
      }),
    };
    const [templates, total] = await Promise.all([
      this.prisma.template.findMany({
        where,
        include: templateInclude,
        orderBy: { updated_at: 'desc' },
        ...paginationArgs(query.page, query.limit),
      }),
      this.prisma.template.count({ where }),
    ]);
    return {
      data: templates.map((template) => this.toView(template)),
      pagination: buildPagination(total, query.page, query.limit),
    };
  }

  async findOne(userId: string, id: string): Promise<TemplateView> {
    return this.toView(await this.getOwned(userId, id));
  }

  async create(userId: string, dto: CreateTemplateDto): Promise<TemplateView> {
    this.assertUniqueColumnNames(dto.columns);
    const template = await this.prisma.template.create({
      data: {
        user_id: userId,
        name: dto.name,
        description: dto.description || null,
        date_format: dto.date_format,
        columns: {
          create: dto.columns.map((column, position) =>
            this.columnData(column, position),
          ),
        },
      },
      include: templateInclude,
    });
    return this.toView(template);
  }

  async duplicate(userId: string, id: string): Promise<TemplateView> {
    const source = await this.getOwned(userId, id);
    const suffix = ' (copy)';
    const copy = await this.prisma.template.create({
      data: {
        user_id: userId,
        name: `${source.name.slice(0, TEMPLATE_NAME_MAX - suffix.length)}${suffix}`,
        description: source.description,
        date_format: source.date_format,
        columns: {
          create: source.columns.map((column, position) =>
            this.columnData(column, position),
          ),
        },
      },
      include: templateInclude,
    });
    return this.toView(copy);
  }

  async update(
    userId: string,
    id: string,
    dto: UpdateTemplateDto,
  ): Promise<TemplateView> {
    const existing = await this.getOwned(userId, id);
    if (dto.columns) this.assertUniqueColumnNames(dto.columns);

    await this.prisma.$transaction(async (tx) => {
      await tx.template.update({
        where: { id },
        data: {
          ...(dto.name !== undefined && { name: dto.name }),
          ...(dto.description !== undefined && {
            description: dto.description || null,
          }),
          ...(dto.date_format !== undefined && {
            date_format: dto.date_format,
          }),
        },
      });

      if (dto.columns) {
        const existingIds = new Set(
          existing.columns.map((column) => column.id),
        );
        const keptIds = dto.columns
          .map((column) => column.id)
          .filter(
            (columnId): columnId is string =>
              !!columnId && existingIds.has(columnId),
          );
        await tx.templateColumn.deleteMany({
          where: { template_id: id, id: { notIn: keptIds } },
        });

        for (const [position, column] of dto.columns.entries()) {
          const data = this.columnData(column, position);
          if (column.id && existingIds.has(column.id)) {
            await tx.templateColumn.update({ where: { id: column.id }, data });
          } else {
            await tx.templateColumn.create({
              data: { ...data, template_id: id },
            });
          }
        }
      }
    });

    return this.findOne(userId, id);
  }

  async remove(userId: string, id: string): Promise<{ id: string }> {
    await this.getOwned(userId, id);
    // Batches keep their own copy of the columns, so they stay usable.
    await this.prisma.template.delete({ where: { id } });
    return { id };
  }

  importFromFile(file: Express.Multer.File): TemplateDraft {
    const fileName = file.originalname;
    const detected = detectFileType(
      file.buffer,
      fileName,
      SPREADSHEET_FILE_TYPES,
    );
    if (!detected) {
      throw new BadRequestException(
        'Upload an Excel (.xlsx, .xls) or CSV file.',
      );
    }
    try {
      const draft = readTemplateFromSpreadsheet(
        file.buffer,
        fileName,
        detected.file_type,
      );
      if (draft.columns.length === 0) {
        throw new BadRequestException(
          draft.warnings[0] ?? 'No columns were found in this file.',
        );
      }
      return draft;
    } catch (error) {
      if (error instanceof BadRequestException) throw error;
      throw new BadRequestException(
        'This file could not be read. Check that it is a valid Excel or CSV file.',
      );
    }
  }

  suggest(name: string): ColumnSuggestion {
    return suggestColumn(name);
  }

  async getOwned(userId: string, id: string): Promise<TemplateWithColumns> {
    const template = await this.prisma.template.findFirst({
      where: { id, user_id: userId },
      include: templateInclude,
    });
    if (!template) throw new NotFoundException('Template not found');
    return template;
  }

  private assertUniqueColumnNames(columns: TemplateColumnDto[]): void {
    const seen = new Set<string>();
    for (const column of columns) {
      const key = column.name.trim().toLowerCase();
      if (seen.has(key)) {
        throw new BadRequestException(
          `Column names must be unique ("${column.name}" appears more than once).`,
        );
      }
      seen.add(key);
    }
  }

  private columnData(column: TemplateColumnDto, position: number) {
    return {
      position,
      name: column.name,
      type: column.type,
      semantic: column.semantic ?? ColumnSemantic.GENERIC,
      required: column.required,
      description: column.description || null,
    };
  }

  private toView(template: TemplateWithColumns): TemplateView {
    return {
      id: template.id,
      name: template.name,
      description: template.description,
      date_format: template.date_format,
      created_at: template.created_at,
      updated_at: template.updated_at,
      batch_count: template._count.batches,
      columns: template.columns.map((column) => ({
        id: column.id,
        position: column.position,
        name: column.name,
        type: column.type,
        semantic: column.semantic,
        required: column.required,
        description: column.description,
      })),
    };
  }
}
