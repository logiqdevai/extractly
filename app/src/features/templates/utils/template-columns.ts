import { ColumnSemantics, ColumnTypes } from "../interfaces/templates.interfaces";
import type { TemplateColumnFormValues } from "../validation-schemas/template.schema";

/** A blank column for the template editor. */
export const EMPTY_COLUMN: TemplateColumnFormValues = {
  name: "",
  type: ColumnTypes.TEXT,
  semantic: ColumnSemantics.GENERIC,
  required: false,
  description: "",
};
