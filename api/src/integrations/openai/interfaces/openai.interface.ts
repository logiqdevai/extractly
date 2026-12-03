export type JsonSchema = Record<string, unknown>;

export interface AiUsage {
  model: string;
  input_tokens: number | null;
  output_tokens: number | null;
}

export interface OcrPageResult {
  page_number: number;
  text: string;
}

export interface OcrImageInput {
  kind: 'image';
  mime_type: string;
  data: Buffer;
}

export interface OcrPdfInput {
  kind: 'pdf';
  data: Buffer;
  /** Page numbers (1-based, in the original document) that the PDF chunk contains, in order. */
  page_numbers: number[];
}

export type OcrInput = OcrImageInput | OcrPdfInput;

export interface OcrResult {
  pages: OcrPageResult[];
  usage: AiUsage;
}

export interface StructuredRequest {
  operation: string;
  system: string;
  user: string;
  schema_name: string;
  schema: JsonSchema;
  /** Correlation id for logs (never content). */
  reference?: string;
}

export interface StructuredResult<T> {
  data: T;
  usage: AiUsage;
}
