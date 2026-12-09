import { z } from "zod";
import type { TFunction } from "i18next";

/** Built per render so messages follow the active language. */
export const createBatchSchemaFactory = (t: TFunction) =>
  z.object({
    name: z.string().trim().min(1, { message: t("schema.nameRequired", { ns: "batches" }) }).max(120, { message: t("schema.nameTooLong", { ns: "batches" }) }),
    template_id: z.string().min(1, { message: t("schema.templateRequired", { ns: "batches" }) }),
  });

export type CreateBatchFormValues = z.infer<ReturnType<typeof createBatchSchemaFactory>>;
