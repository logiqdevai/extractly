import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCreateBatch } from "@/features/batches/hooks/use-batches";
import { createBatchSchemaFactory, type CreateBatchFormValues } from "@/features/batches/validation-schemas/batch.schema";
import type { Template } from "@/features/templates/interfaces/templates.interfaces";
import { Routes } from "@/routes/routes";

function defaultBatchName(language: string) {
  return new Intl.DateTimeFormat(language, {
    month: "long",
    year: "numeric",
  }).format(new Date());
}

interface NewBatchFormProps {
  /** Loaded before the form mounts, so a single template can be the default. */
  templates: Template[];
  initialTemplateId: string | null;
}

export function NewBatchForm({ templates, initialTemplateId }: NewBatchFormProps) {
  const { t, i18n } = useTranslation("batches");
  const navigate = useNavigate();
  const createBatch = useCreateBatch();
  const list = templates;
  const preset = initialTemplateId && list.some((template) => template.id === initialTemplateId) ? initialTemplateId : list.length === 1 ? list[0].id : "";
  const form = useForm<CreateBatchFormValues>({
    resolver: zodResolver(createBatchSchemaFactory(t)),
    defaultValues: { name: defaultBatchName(i18n.language), template_id: preset },
  });
  const selected = list.find((template) => template.id === form.watch("template_id"));

  return (
    <Form {...form}>
      <form
        noValidate
        onSubmit={form.handleSubmit((values) =>
          createBatch.mutate(values, {
            onSuccess: (batch) => navigate(Routes.batches.upload(batch.id)),
          }),
        )}
        className="flex max-w-2xl flex-col gap-5 rounded-xl border bg-card p-4 sm:p-6"
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("newForm.nameLabel")}</FormLabel>
              <FormControl>
                <Input className="h-10" placeholder={t("newForm.namePlaceholder")} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="template_id"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("newForm.templateLabel")}</FormLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <FormControl>
                  <SelectTrigger className="h-10" aria-label={t("newForm.templateLabel")}>
                    <SelectValue placeholder={t("newForm.templatePlaceholder")} />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {list.map((template) => (
                    <SelectItem key={template.id} value={template.id}>
                      {template.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selected && (
                <FormDescription className="break-words">
                  {t("newForm.columnsSummary", { count: selected.columns.length, names: selected.columns.map((column) => column.name).join(", ") })}
                </FormDescription>
              )}
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button type="button" variant="outline" className="h-10" asChild>
            <Link to={Routes.batches.root}>{t("newForm.cancel")}</Link>
          </Button>
          <Button type="submit" className="h-10" loading={createBatch.isPending}>
            {t("newForm.continue")}
          </Button>
        </div>
      </form>
    </Form>
  );
}
