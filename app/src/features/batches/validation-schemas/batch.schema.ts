import { z } from "zod";

export const createBatchSchema = z.object({
  name: z.string().trim().min(1, { message: "Give the batch a name" }).max(120, { message: "Keep the name under 120 characters" }),
  template_id: z.string().min(1, { message: "Choose a template" }),
});

export type CreateBatchFormValues = z.infer<typeof createBatchSchema>;
