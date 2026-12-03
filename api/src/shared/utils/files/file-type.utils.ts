import { createHash } from 'crypto';

export const SupportedFileTypes = {
  PDF: 'pdf',
  JPG: 'jpg',
  JPEG: 'jpeg',
  PNG: 'png',
  WEBP: 'webp',
  XLS: 'xls',
  XLSX: 'xlsx',
  CSV: 'csv',
} as const;

export type SupportedFileType =
  (typeof SupportedFileTypes)[keyof typeof SupportedFileTypes];

export const DOCUMENT_FILE_TYPES: SupportedFileType[] =
  Object.values(SupportedFileTypes);
export const SPREADSHEET_FILE_TYPES: SupportedFileType[] = [
  SupportedFileTypes.XLS,
  SupportedFileTypes.XLSX,
  SupportedFileTypes.CSV,
];
export const IMAGE_FILE_TYPES: SupportedFileType[] = [
  SupportedFileTypes.JPG,
  SupportedFileTypes.JPEG,
  SupportedFileTypes.PNG,
  SupportedFileTypes.WEBP,
];

const MIME_TYPES: Record<SupportedFileType, string> = {
  pdf: 'application/pdf',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  xls: 'application/vnd.ms-excel',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  csv: 'text/csv',
};

type Signature =
  'pdf' | 'jpeg' | 'png' | 'webp' | 'zip' | 'ole' | 'text' | 'unknown';

function startsWith(buffer: Buffer, bytes: number[], offset = 0): boolean {
  return (
    buffer.length >= offset + bytes.length &&
    bytes.every((byte, index) => buffer[offset + index] === byte)
  );
}

function signatureOf(buffer: Buffer): Signature {
  if (startsWith(buffer, [0x25, 0x50, 0x44, 0x46])) return 'pdf'; // %PDF
  if (startsWith(buffer, [0xff, 0xd8, 0xff])) return 'jpeg';
  if (startsWith(buffer, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
    return 'png';
  if (
    startsWith(buffer, [0x52, 0x49, 0x46, 0x46]) &&
    startsWith(buffer, [0x57, 0x45, 0x42, 0x50], 8)
  )
    return 'webp';
  if (startsWith(buffer, [0x50, 0x4b, 0x03, 0x04])) return 'zip'; // xlsx
  if (startsWith(buffer, [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]))
    return 'ole'; // xls
  const sample = buffer.subarray(0, 8192);
  const looksBinary =
    sample.includes(0) &&
    !startsWith(buffer, [0xff, 0xfe]) &&
    !startsWith(buffer, [0xfe, 0xff]);
  return sample.length > 0 && !looksBinary ? 'text' : 'unknown';
}

const SIGNATURE_FOR_TYPE: Record<SupportedFileType, Signature> = {
  pdf: 'pdf',
  jpg: 'jpeg',
  jpeg: 'jpeg',
  png: 'png',
  webp: 'webp',
  xlsx: 'zip',
  xls: 'ole',
  csv: 'text',
};

export function extensionOf(fileName: string): string {
  const match = /\.([a-z0-9]+)$/i.exec(fileName.trim());
  return match ? match[1].toLowerCase() : '';
}

export interface DetectedFile {
  file_type: SupportedFileType;
  mime_type: string;
}

/**
 * Identifies an uploaded file from its content (magic bytes), cross-checked with its extension.
 * Returns null for anything that is not an allowed type, whatever the browser claimed.
 */
export function detectFileType(
  buffer: Buffer,
  fileName: string,
  allowed: SupportedFileType[] = DOCUMENT_FILE_TYPES,
): DetectedFile | null {
  if (!buffer.length) return null;
  const signature = signatureOf(buffer);
  const extension = extensionOf(fileName) as SupportedFileType;

  if (
    allowed.includes(extension) &&
    SIGNATURE_FOR_TYPE[extension] === signature
  ) {
    return { file_type: extension, mime_type: MIME_TYPES[extension] };
  }

  // Extension missing or wrong (e.g. a scan saved as .bin): trust unambiguous binary signatures.
  const bySignature: Partial<Record<Signature, SupportedFileType>> = {
    pdf: SupportedFileTypes.PDF,
    jpeg: SupportedFileTypes.JPG,
    png: SupportedFileTypes.PNG,
    webp: SupportedFileTypes.WEBP,
    ole: SupportedFileTypes.XLS,
  };
  const fallback = bySignature[signature];
  if (fallback && allowed.includes(fallback)) {
    return { file_type: fallback, mime_type: MIME_TYPES[fallback] };
  }
  return null;
}

export function sha256(buffer: Buffer): string {
  return createHash('sha256').update(buffer).digest('hex');
}

/** Strips any path and control characters from an uploaded file name. */
export function sanitizeFileName(originalName: string): string {
  const name = (originalName.split(/[/\\]/).pop() ?? '')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u001f\u007f]/g, '')
    .trim();
  return (name || 'document').slice(0, 255);
}
