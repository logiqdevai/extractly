import type { ColumnSemantic, ColumnType, DateFormat } from 'generated/prisma';

export interface TemplateColumnView {
  id: string;
  position: number;
  name: string;
  type: ColumnType;
  semantic: ColumnSemantic;
  required: boolean;
  description: string | null;
}

export interface TemplateView {
  id: string;
  name: string;
  description: string | null;
  date_format: DateFormat;
  created_at: Date;
  updated_at: Date;
  columns: TemplateColumnView[];
  batch_count: number;
}

export interface TemplateDraftColumn {
  name: string;
  type: ColumnType;
  semantic: ColumnSemantic;
  required: boolean;
  description: string | null;
}

export interface TemplateDraft {
  name: string;
  sheet_name: string | null;
  columns: TemplateDraftColumn[];
  warnings: string[];
}
