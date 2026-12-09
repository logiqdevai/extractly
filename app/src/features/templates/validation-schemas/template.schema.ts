import { z } from "zod";
import { t } from "@/i18n";
import { ColumnSemantics, ColumnTypes, DateFormats } from "../interfaces/templates.interfaces";

/** Built per call so validation messages follow the active language. */
export function createTemplateColumnSchema() {
  return z.object({
    id: z.string().optional(),
    name: z.string().trim().min(1, { message: t("templates:validation.columnNameRequired") }).max(100, { message: t("templates:validation.columnNameMax") }),
    type: z.enum(Object.values(ColumnTypes) as [string, ...string[]]),
    semantic: z.enum(Object.values(ColumnSemantics) as [string, ...string[]]),
    required: z.boolean(),
    description: z.string().max(500, { message: t("templates:validation.instructionMax") }),
  });
}

export function createTemplateSchema() {
  return z
    .object({
      name: z.string().trim().min(1, { message: t("templates:validation.nameRequired") }).max(120),
      description: z.string().max(500),
      date_format: z.enum(Object.values(DateFormats) as [string, ...string[]]),
      columns: z.array(createTemplateColumnSchema()).min(1, { message: t("templates:validation.columnsMin") }).max(80, { message: t("templates:validation.columnsMax") }),
    })
    .superRefine((value, context) => {
      const seen = new Map<string, number>();
      value.columns.forEach((column, index) => {
        const key = column.name.trim().toLowerCase();
        if (!key) return;
        if (seen.has(key)) {
          context.addIssue({ code: "custom", path: ["columns", index, "name"], message: t("templates:validation.duplicateName") });
        }
        seen.set(key, index);
      });
    });
}

export type TemplateFormValues = z.infer<ReturnType<typeof createTemplateSchema>>;
export type TemplateColumnFormValues = z.infer<ReturnType<typeof createTemplateColumnSchema>>;
