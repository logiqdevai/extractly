import { t } from "@/i18n";
import { ColumnTypes, type ColumnType } from "@/features/templates/interfaces/templates.interfaces";

export const ColumnTypeFormOptions: { id: ColumnType; label: string }[] = [
  { id: ColumnTypes.TEXT, get label() { return t("templates:options.types.TEXT"); } },
  { id: ColumnTypes.NUMBER, get label() { return t("templates:options.types.NUMBER"); } },
  { id: ColumnTypes.AMOUNT, get label() { return t("templates:options.types.AMOUNT"); } },
  { id: ColumnTypes.DATE, get label() { return t("templates:options.types.DATE"); } },
  { id: ColumnTypes.PERCENTAGE, get label() { return t("templates:options.types.PERCENTAGE"); } },
];

export const ColumnTypeDescriptionOptions: Record<ColumnType, string> = {
  get [ColumnTypes.TEXT]() { return t("templates:options.typeDescriptions.TEXT"); },
  get [ColumnTypes.NUMBER]() { return t("templates:options.typeDescriptions.NUMBER"); },
  get [ColumnTypes.AMOUNT]() { return t("templates:options.typeDescriptions.AMOUNT"); },
  get [ColumnTypes.DATE]() { return t("templates:options.typeDescriptions.DATE"); },
  get [ColumnTypes.PERCENTAGE]() { return t("templates:options.typeDescriptions.PERCENTAGE"); },
};
