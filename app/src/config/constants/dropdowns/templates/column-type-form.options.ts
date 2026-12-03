import { ColumnTypes, type ColumnType } from "@/features/templates/interfaces/templates.interfaces";

export const ColumnTypeFormOptions: { id: ColumnType; label: string }[] = [
  { id: ColumnTypes.TEXT, label: "Text" },
  { id: ColumnTypes.NUMBER, label: "Number" },
  { id: ColumnTypes.AMOUNT, label: "Amount" },
  { id: ColumnTypes.DATE, label: "Date" },
  { id: ColumnTypes.PERCENTAGE, label: "Percentage" },
];

export const ColumnTypeDescriptionOptions: Record<ColumnType, string> = {
  [ColumnTypes.TEXT]: "Copied as written",
  [ColumnTypes.NUMBER]: "Whole or decimal number",
  [ColumnTypes.AMOUNT]: "Money, 2 decimals",
  [ColumnTypes.DATE]: "Real Excel date",
  [ColumnTypes.PERCENTAGE]: "e.g. 24%",
};
