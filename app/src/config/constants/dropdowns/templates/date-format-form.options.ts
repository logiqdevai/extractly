import { DateFormats, type DateFormat } from "@/features/templates/interfaces/templates.interfaces";

export const DateFormatFormOptions: { id: DateFormat; label: string }[] = [
  { id: DateFormats.DD_MM_YYYY, label: "DD/MM/YYYY (15/11/2026)" },
  { id: DateFormats.MM_DD_YYYY, label: "MM/DD/YYYY (11/15/2026)" },
  { id: DateFormats.YYYY_MM_DD, label: "YYYY-MM-DD (2026-11-15)" },
];
