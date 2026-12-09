import { t } from "@/i18n";
import { DateFormats, type DateFormat } from "@/features/templates/interfaces/templates.interfaces";

export const DateFormatFormOptions: { id: DateFormat; label: string }[] = [
  { id: DateFormats.DD_MM_YYYY, get label() { return t("templates:options.dateFormats.DD_MM_YYYY"); } },
  { id: DateFormats.MM_DD_YYYY, get label() { return t("templates:options.dateFormats.MM_DD_YYYY"); } },
  { id: DateFormats.YYYY_MM_DD, get label() { return t("templates:options.dateFormats.YYYY_MM_DD"); } },
];
