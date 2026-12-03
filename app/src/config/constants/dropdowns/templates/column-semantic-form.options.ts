import { ColumnSemantics, type ColumnSemantic } from "@/features/templates/interfaces/templates.interfaces";

/** What a column means, so the app can check totals, VAT numbers and duplicates. */
export const ColumnSemanticFormOptions: { id: ColumnSemantic; label: string }[] = [
  { id: ColumnSemantics.GENERIC, label: "Other" },
  { id: ColumnSemantics.DOCUMENT_DATE, label: "Document date" },
  { id: ColumnSemantics.DUE_DATE, label: "Due date" },
  { id: ColumnSemantics.INVOICE_NUMBER, label: "Invoice number" },
  { id: ColumnSemantics.SUPPLIER_NAME, label: "Supplier name" },
  { id: ColumnSemantics.SUPPLIER_VAT, label: "Supplier VAT number" },
  { id: ColumnSemantics.CUSTOMER_NAME, label: "Customer name" },
  { id: ColumnSemantics.CUSTOMER_VAT, label: "Customer VAT number" },
  { id: ColumnSemantics.NET_AMOUNT, label: "Net amount" },
  { id: ColumnSemantics.VAT_AMOUNT, label: "VAT amount" },
  { id: ColumnSemantics.TOTAL_AMOUNT, label: "Total amount" },
  { id: ColumnSemantics.VAT_RATE, label: "VAT rate" },
  { id: ColumnSemantics.CURRENCY, label: "Currency" },
  { id: ColumnSemantics.DESCRIPTION, label: "Description" },
];
