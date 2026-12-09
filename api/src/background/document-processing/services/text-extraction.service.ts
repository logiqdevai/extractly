import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PageTextSource } from 'generated/prisma';
import { PDFDocument } from 'pdf-lib';
import { PDFParse } from 'pdf-parse';
import { typedConfig } from '@/shared/config/app-config';
import { OpenAiService } from '@/integrations/openai/services/openai.service';
import {
  IMAGE_FILE_TYPES,
  SPREADSHEET_FILE_TYPES,
  SupportedFileTypes,
  type SupportedFileType,
} from '@/shared/utils/files/file-type.utils';
import {
  cellToText,
  readWorkbook,
  sheetRows,
} from '@/shared/utils/files/spreadsheet.utils';
import { ProcessingError } from '../processing.errors';

export interface ExtractedPage {
  page_number: number;
  text: string;
  source: PageTextSource;
}

export interface TextExtractionInput {
  id: string;
  file_type: string;
  mime_type: string;
}

/** A page with fewer meaningful characters than this in its text layer is treated as scanned. */
const MIN_TEXT_LAYER_CHARS = 25;
const OCR_PAGES_PER_REQUEST = 3;
const MAX_SPREADSHEET_SHEETS = 20;
const MAX_SPREADSHEET_ROWS = 2000;

function meaningfulLength(text: string): number {
  return text.replace(/[\s\-_.|·•]/g, '').length;
}

function cleanText(text: string): string {
  return text
    .replace(/\r\n?/g, '\n')
    .replace(/[ \t\u00a0]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * Reads the text of each page of a file held in memory:
 * PDF text layer directly; scanned PDF pages and photos through OpenAI vision OCR; spreadsheets as rows.
 */
@Injectable()
export class TextExtractionService {
  private readonly logger = new Logger(TextExtractionService.name);
  private readonly maxOcrPages: number;

  constructor(
    private readonly openAi: OpenAiService,
    config: ConfigService,
  ) {
    this.maxOcrPages = typedConfig(config).get('OCR_MAX_PDF_PAGES', {
      infer: true,
    });
  }

  async extract(
    document: TextExtractionInput,
    buffer: Buffer,
  ): Promise<ExtractedPage[]> {
    const fileType = document.file_type as SupportedFileType;

    if (fileType === SupportedFileTypes.PDF)
      return this.fromPdf(document.id, buffer);
    if (IMAGE_FILE_TYPES.includes(fileType))
      return this.fromImage(document.id, buffer, document.mime_type);
    if (SPREADSHEET_FILE_TYPES.includes(fileType))
      return this.fromSpreadsheet(buffer, fileType);

    throw new ProcessingError('This file type is not supported.', false, true);
  }

  private async fromImage(
    documentId: string,
    buffer: Buffer,
    mimeType: string,
  ): Promise<ExtractedPage[]> {
    const { pages } = await this.openAi.ocr(
      { kind: 'image', mime_type: mimeType, data: buffer },
      documentId,
    );
    return [
      {
        page_number: 1,
        text: cleanText(pages[0]?.text ?? ''),
        source: PageTextSource.OCR,
      },
    ];
  }

  private async fromPdf(
    documentId: string,
    buffer: Buffer,
  ): Promise<ExtractedPage[]> {
    const textLayer = await this.readPdfTextLayer(buffer);
    const pages: ExtractedPage[] = textLayer.map((text, index) => ({
      page_number: index + 1,
      text: cleanText(text),
      source: PageTextSource.TEXT_LAYER,
    }));

    const scanned = pages
      .filter((page) => meaningfulLength(page.text) < MIN_TEXT_LAYER_CHARS)
      .map((page) => page.page_number);
    if (scanned.length === 0) return pages;

    if (scanned.length > this.maxOcrPages) {
      throw new ProcessingError(
        `This PDF has ${scanned.length} scanned pages; the limit is ${this.maxOcrPages}. Split it into smaller files.`,
        false,
        true,
      );
    }

    let source: PDFDocument;
    try {
      source = await PDFDocument.load(buffer, {
        ignoreEncryption: true,
        updateMetadata: false,
      });
    } catch {
      throw new ProcessingError(
        'This PDF could not be opened for OCR. It may be damaged.',
        false,
        true,
      );
    }

    for (
      let start = 0;
      start < scanned.length;
      start += OCR_PAGES_PER_REQUEST
    ) {
      const chunk = scanned.slice(start, start + OCR_PAGES_PER_REQUEST);
      const part = await PDFDocument.create();
      const copied = await part.copyPages(
        source,
        chunk.map((pageNumber) => pageNumber - 1),
      );
      copied.forEach((page) => part.addPage(page));
      const bytes = Buffer.from(await part.save());

      const { pages: ocrPages } = await this.openAi.ocr(
        { kind: 'pdf', data: bytes, page_numbers: chunk },
        documentId,
      );
      for (const ocrPage of ocrPages) {
        const target = pages[ocrPage.page_number - 1];
        const text = cleanText(ocrPage.text);
        if (target && meaningfulLength(text) >= meaningfulLength(target.text)) {
          target.text = text;
          target.source = PageTextSource.OCR;
        }
      }
    }

    this.logger.log({
      event: 'ocr.pdf_pages_read',
      document_id: documentId,
      pages: pages.length,
      ocr_pages: scanned.length,
    });
    return pages;
  }

  private async readPdfTextLayer(buffer: Buffer): Promise<string[]> {
    const parser = new PDFParse({ data: new Uint8Array(buffer) });
    try {
      const result = await parser.getText();
      const sorted = [...result.pages].sort((a, b) => a.num - b.num);
      if (sorted.length === 0)
        throw new ProcessingError('This PDF has no pages.', false, true);
      return sorted.map((page) => page.text ?? '');
    } catch (error) {
      if (error instanceof ProcessingError) throw error;
      const name = error instanceof Error ? error.name : '';
      if (
        /password/i.test(name) ||
        /password/i.test(error instanceof Error ? error.message : '')
      ) {
        throw new ProcessingError(
          'This PDF is password-protected. Remove the password and upload it again.',
          false,
          true,
        );
      }
      throw new ProcessingError(
        'This PDF could not be read. It may be damaged.',
        false,
        true,
      );
    } finally {
      await parser.destroy().catch(() => undefined);
    }
  }

  private fromSpreadsheet(
    buffer: Buffer,
    fileType: SupportedFileType,
  ): ExtractedPage[] {
    let workbook;
    try {
      workbook = readWorkbook(buffer, fileType);
    } catch {
      throw new ProcessingError(
        'This spreadsheet could not be read. It may be damaged.',
        false,
        true,
      );
    }

    const pages: ExtractedPage[] = [];
    for (const sheetName of workbook.SheetNames.slice(
      0,
      MAX_SPREADSHEET_SHEETS,
    )) {
      const rows = sheetRows(workbook.Sheets[sheetName], MAX_SPREADSHEET_ROWS);
      const lines = rows
        .map((row) => row.map(cellToText))
        .filter((cells) => cells.some(Boolean))
        .map((cells) => cells.join(' | ').replace(/( \| )+$/, ''));
      if (lines.length === 0) continue;
      pages.push({
        page_number: pages.length + 1,
        text: [`Sheet: ${sheetName}`, ...lines].join('\n'),
        source: PageTextSource.SPREADSHEET,
      });
    }

    if (pages.length === 0)
      throw new ProcessingError('This spreadsheet is empty.', false, true);
    return pages;
  }
}
