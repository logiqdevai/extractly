export const ColumnTypes = {
  TEXT: "TEXT",
  NUMBER: "NUMBER",
  AMOUNT: "AMOUNT",
  DATE: "DATE",
  PERCENTAGE: "PERCENTAGE",
} as const;
export type ColumnType = (typeof ColumnTypes)[keyof typeof ColumnTypes];

export const ColumnSemantics = {
  GENERIC: "GENERIC",
  DOCUMENT_DATE: "DOCUMENT_DATE",
  DUE_DATE: "DUE_DATE",
  INVOICE_NUMBER: "INVOICE_NUMBER",
  SUPPLIER_NAME: "SUPPLIER_NAME",
  SUPPLIER_VAT: "SUPPLIER_VAT",
  CUSTOMER_NAME: "CUSTOMER_NAME",
  CUSTOMER_VAT: "CUSTOMER_VAT",
  NET_AMOUNT: "NET_AMOUNT",
  VAT_AMOUNT: "VAT_AMOUNT",
  TOTAL_AMOUNT: "TOTAL_AMOUNT",
  VAT_RATE: "VAT_RATE",
  CURRENCY: "CURRENCY",
  DESCRIPTION: "DESCRIPTION",
} as const;
export type ColumnSemantic = (typeof ColumnSemantics)[keyof typeof ColumnSemantics];

export const DateFormats = {
  DD_MM_YYYY: "DD_MM_YYYY",
  MM_DD_YYYY: "MM_DD_YYYY",
  YYYY_MM_DD: "YYYY_MM_DD",
} as const;
export type DateFormat = (typeof DateFormats)[keyof typeof DateFormats];

export interface TemplateColumn {
  id: string;
  position: number;
  name: string;
  type: ColumnType;
  semantic: ColumnSemantic;
  required: boolean;
  description: string | null;
}

export interface Template {
  id: string;
  name: string;
  description: string | null;
  date_format: DateFormat;
  created_at: string;
  updated_at: string;
  columns: TemplateColumn[];
  batch_count: number;
}

export interface TemplateColumnDto {
  id?: string;
  name: string;
  type: ColumnType;
  semantic?: ColumnSemantic;
  required: boolean;
  description?: string | null;
}

export interface CreateTemplateDto {
  name: string;
  description?: string | null;
  date_format?: DateFormat;
  columns: TemplateColumnDto[];
}

export type UpdateTemplateDto = Partial<CreateTemplateDto>;

export interface TemplateDraftColumn {
  name: string;
  type: ColumnType;
  semantic: ColumnSemantic;
  required: boolean;
  description: string | null;
}

/** A template read from an uploaded Excel file, for the user to review before saving. */
export interface TemplateDraft {
  name: string;
  sheet_name: string | null;
  columns: TemplateDraftColumn[];
  warnings: string[];
}

export interface ColumnSuggestion {
  semantic: ColumnSemantic;
  type: ColumnType;
}
