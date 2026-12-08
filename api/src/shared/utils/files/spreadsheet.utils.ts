import * as XLSX from 'xlsx';
import { SupportedFileTypes, type SupportedFileType } from './file-type.utils';

export type CellValue = string | number | boolean | Date | null;

/** Decodes CSV bytes: UTF-8 (with or without BOM), UTF-16, or Greek Windows-1253 as a fallback. */
export function decodeText(buffer: Buffer): string {
  if (buffer[0] === 0xff && buffer[1] === 0xfe)
    return new TextDecoder('utf-16le').decode(buffer.subarray(2));
  if (buffer[0] === 0xfe && buffer[1] === 0xff)
    return new TextDecoder('utf-16be').decode(buffer.subarray(2));
  const utf8 = new TextDecoder('utf-8').decode(buffer);
  if (!utf8.includes('\ufffd')) return utf8.replace(/^\ufeff/, '');
  try {
    return new TextDecoder('windows-1253').decode(buffer);
  } catch {
    return utf8;
  }
}

/** Reads an XLS, XLSX or CSV file held in memory. Nothing touches the disk. */
export function readWorkbook(
  buffer: Buffer,
  fileType: SupportedFileType,
): XLSX.WorkBook {
  if (fileType === SupportedFileTypes.CSV) {
    // raw: keep every CSV cell as the text in the file. Letting the library guess would turn "100,00"
    // into 10000, drop the leading zero of 094019245 and shift dates by a time zone.
    return XLSX.read(decodeText(buffer), {
      type: 'string',
      raw: true,
      dense: true,
    });
  }
  return XLSX.read(buffer, {
    type: 'buffer',
    cellDates: true,
    dense: true,
    cellHTML: false,
    cellFormula: false,
  });
}

export function sheetRows(
  sheet: XLSX.WorkSheet,
  maxRows: number,
): CellValue[][] {
  const rows = XLSX.utils.sheet_to_json<CellValue[]>(sheet, {
    header: 1,
    raw: true,
    blankrows: false,
    defval: null,
    rawNumbers: true,
  });
  return rows.slice(0, maxRows);
}

export function cellToText(cell: CellValue): string {
  if (cell === null || cell === undefined) return '';
  if (cell instanceof Date) {
    if (Number.isNaN(cell.getTime())) return '';
    return cell.toISOString().slice(0, 10);
  }
  return String(cell).trim();
}
