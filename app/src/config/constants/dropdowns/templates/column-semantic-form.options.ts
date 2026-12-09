import { t } from "@/i18n";
import { ColumnSemantics, type ColumnSemantic } from "@/features/templates/interfaces/templates.interfaces";

/** Labels are getters so they follow the active language at render time.
 * What a column means, so the app can check totals, VAT numbers and duplicates. */
export const ColumnSemanticFormOptions: { id: ColumnSemantic; label: string }[] = [
  { id: ColumnSemantics.GENERIC, get label() { return t("templates:options.semantics.GENERIC"); } },
  { id: ColumnSemantics.DOCUMENT_DATE, get label() { return t("templates:options.semantics.DOCUMENT_DATE"); } },
  { id: ColumnSemantics.DUE_DATE, get label() { return t("templates:options.semantics.DUE_DATE"); } },
  { id: ColumnSemantics.INVOICE_NUMBER, get label() { return t("templates:options.semantics.INVOICE_NUMBER"); } },
  { id: ColumnSemantics.SUPPLIER_NAME, get label() { return t("templates:options.semantics.SUPPLIER_NAME"); } },
  { id: ColumnSemantics.SUPPLIER_VAT, get label() { return t("templates:options.semantics.SUPPLIER_VAT"); } },
  { id: ColumnSemantics.CUSTOMER_NAME, get label() { return t("templates:options.semantics.CUSTOMER_NAME"); } },
  { id: ColumnSemantics.CUSTOMER_VAT, get label() { return t("templates:options.semantics.CUSTOMER_VAT"); } },
  { id: ColumnSemantics.NET_AMOUNT, get label() { return t("templates:options.semantics.NET_AMOUNT"); } },
  { id: ColumnSemantics.VAT_AMOUNT, get label() { return t("templates:options.semantics.VAT_AMOUNT"); } },
  { id: ColumnSemantics.TOTAL_AMOUNT, get label() { return t("templates:options.semantics.TOTAL_AMOUNT"); } },
  { id: ColumnSemantics.VAT_RATE, get label() { return t("templates:options.semantics.VAT_RATE"); } },
  { id: ColumnSemantics.CURRENCY, get label() { return t("templates:options.semantics.CURRENCY"); } },
  { id: ColumnSemantics.DESCRIPTION, get label() { return t("templates:options.semantics.DESCRIPTION"); } },
];
