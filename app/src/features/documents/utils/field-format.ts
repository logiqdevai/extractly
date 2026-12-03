import { ColumnTypes, DateFormats, type ColumnType, type DateFormat } from "@/features/templates/interfaces/templates.interfaces";

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Shows a stored ISO date in the batch's date format (e.g. 2026-11-15 → 15/11/2026). */
export function formatDateValue(value: string, dateFormat: DateFormat): string {
  const match = ISO_DATE.exec(value);
  if (!match) return value;
  const [, year, month, day] = match;
  if (dateFormat === DateFormats.MM_DD_YYYY) return `${month}/${day}/${year}`;
  if (dateFormat === DateFormats.YYYY_MM_DD) return `${year}-${month}-${day}`;
  return `${day}/${month}/${year}`;
}

/** The text shown in a review cell. Stored values are canonical; anything that didn't parse is shown as is. */
export function formatFieldValue(type: ColumnType, value: string | null | undefined, dateFormat: DateFormat): string {
  if (value === null || value === undefined || value === "") return "";
  if (type === ColumnTypes.DATE) return formatDateValue(value, dateFormat);
  if (type === ColumnTypes.PERCENTAGE && /^-?\d+(\.\d+)?$/.test(value)) return `${value}%`;
  return value;
}

/** The text put in the input when a cell is edited; the server reads it back with the same date format. */
export function editableFieldValue(type: ColumnType, value: string | null | undefined, dateFormat: DateFormat): string {
  if (value === null || value === undefined) return "";
  if (type === ColumnTypes.DATE) return formatDateValue(value, dateFormat);
  return value;
}

export function inputModeFor(type: ColumnType): "text" | "decimal" {
  return type === ColumnTypes.AMOUNT || type === ColumnTypes.NUMBER || type === ColumnTypes.PERCENTAGE ? "decimal" : "text";
}

export function placeholderFor(type: ColumnType, dateFormat: DateFormat): string {
  if (type !== ColumnTypes.DATE) return "";
  return dateFormat === DateFormats.MM_DD_YYYY ? "MM/DD/YYYY" : dateFormat === DateFormats.YYYY_MM_DD ? "YYYY-MM-DD" : "DD/MM/YYYY";
}

/** Splits text around case-insensitive matches of `needle`, for highlighting a value in the page text. */
export function splitForHighlight(text: string, needle: string): { text: string; match: boolean }[] {
  const target = needle.trim();
  if (target.length < 2) return [{ text, match: false }];
  const lower = text.toLowerCase();
  const search = target.toLowerCase();
  const parts: { text: string; match: boolean }[] = [];
  let from = 0;
  for (let index = lower.indexOf(search); index !== -1; index = lower.indexOf(search, from)) {
    if (index > from) parts.push({ text: text.slice(from, index), match: false });
    parts.push({ text: text.slice(index, index + search.length), match: true });
    from = index + search.length;
  }
  if (from < text.length) parts.push({ text: text.slice(from), match: false });
  return parts.length ? parts : [{ text, match: false }];
}
