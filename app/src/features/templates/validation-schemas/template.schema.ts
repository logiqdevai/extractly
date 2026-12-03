import { z } from "zod";
import { ColumnSemantics, ColumnTypes, DateFormats } from "../interfaces/templates.interfaces";

export const templateColumnSchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(1, { message: "Give the column a name" }).max(100, { message: "Keep the name under 100 characters" }),
  type: z.enum(Object.values(ColumnTypes) as [string, ...string[]]),
  semantic: z.enum(Object.values(ColumnSemantics) as [string, ...string[]]),
  required: z.boolean(),
  description: z.string().max(500, { message: "Keep the instruction under 500 characters" }),
});

export const templateSchema = z
  .object({
    name: z.string().trim().min(1, { message: "Give the template a name" }).max(120),
    description: z.string().max(500),
    date_format: z.enum(Object.values(DateFormats) as [string, ...string[]]),
    columns: z.array(templateColumnSchema).min(1, { message: "Add at least one column" }).max(80, { message: "A template can have up to 80 columns" }),
  })
  .superRefine((value, context) => {
    const seen = new Map<string, number>();
    value.columns.forEach((column, index) => {
      const key = column.name.trim().toLowerCase();
      if (!key) return;
      if (seen.has(key)) {
        context.addIssue({ code: "custom", path: ["columns", index, "name"], message: "Another column already has this name" });
      }
      seen.set(key, index);
    });
  });

export type TemplateFormValues = z.infer<typeof templateSchema>;
export type TemplateColumnFormValues = z.infer<typeof templateColumnSchema>;
