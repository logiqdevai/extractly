import i18n from "@/i18n";
import { LANGUAGE_LOCALES, type Language } from "@/i18n/languages";

function locale(): string {
  return LANGUAGE_LOCALES[i18n.language as Language] ?? "en-GB";
}

function toDate(value: string | Date | null | undefined): Date | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** 03/12/2026 */
export function formatDate(value: string | Date | null | undefined): string {
  const date = toDate(value);
  return date ? new Intl.DateTimeFormat(locale(), { day: "2-digit", month: "2-digit", year: "numeric" }).format(date) : "—";
}

/** 03/12/2026, 14:05 */
export function formatDateTime(value: string | Date | null | undefined): string {
  const date = toDate(value);
  return date
    ? new Intl.DateTimeFormat(locale(), { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(date)
    : "—";
}

/** Stored ISO date "2026-11-15" shown in the batch's date format. */
export function formatIsoDate(iso: string, format: "DD_MM_YYYY" | "MM_DD_YYYY" | "YYYY_MM_DD"): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return iso;
  const [, year, month, day] = match;
  if (format === "MM_DD_YYYY") return `${month}/${day}/${year}`;
  if (format === "YYYY_MM_DD") return `${year}-${month}-${day}`;
  return `${day}/${month}/${year}`;
}
