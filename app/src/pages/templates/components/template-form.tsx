import { useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ColumnTypeDescriptionOptions, ColumnTypeFormOptions } from "@/config/constants/dropdowns/templates/column-type-form.options";
import { ColumnSemanticFormOptions } from "@/config/constants/dropdowns/templates/column-semantic-form.options";
import { DateFormatFormOptions } from "@/config/constants/dropdowns/templates/date-format-form.options";
import { getColumnSuggestion } from "@/features/templates/services/templates.services";
import { createTemplateSchema, type TemplateFormValues } from "@/features/templates/validation-schemas/template.schema";
import { ColumnSemantics, ColumnTypes, type ColumnType } from "@/features/templates/interfaces/templates.interfaces";
import { EMPTY_COLUMN } from "@/features/templates/utils/template-columns";


interface TemplateFormProps {
  defaultValues: TemplateFormValues;
  onSubmit: (values: TemplateFormValues) => void;
  onCancel: () => void;
  isSaving: boolean;
  submitLabel: string;
  /** Lets the page know whether there is anything to lose when leaving. */
  onDirtyChange?: (dirty: boolean) => void;
}

export function TemplateForm({ defaultValues, onSubmit, onCancel, isSaving, submitLabel, onDirtyChange }: TemplateFormProps) {

  const { t, i18n } = useTranslation("templates");
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const schema = useMemo(() => createTemplateSchema(), [i18n.language]);
  const form = useForm<TemplateFormValues>({ resolver: zodResolver(schema), defaultValues, mode: "onTouched" });
  const columns = useFieldArray({ control: form.control, name: "columns", keyName: "fieldKey" });
  const { isDirty } = form.formState;

  useEffect(() => onDirtyChange?.(isDirty), [isDirty, onDirtyChange]);

  /** For a new column, guess its type and meaning from the name (e.g. "VAT %" → percentage, VAT rate). */
  const suggestFor = async (index: number) => {
    const column = form.getValues(`columns.${index}`);
    if (column.id || !column.name.trim() || column.semantic !== ColumnSemantics.GENERIC) return;
    try {
      const suggestion = await getColumnSuggestion(column.name.trim());
      const current = form.getValues(`columns.${index}`);
      if (current.name !== column.name || current.semantic !== ColumnSemantics.GENERIC) return;
      form.setValue(`columns.${index}.semantic`, suggestion.semantic, { shouldDirty: true });
      if (current.type === ColumnTypes.TEXT) form.setValue(`columns.${index}.type`, suggestion.type, { shouldDirty: true });
    } catch {
      // A suggestion is only a convenience.
    }
  };

  const columnsError = form.formState.errors.columns?.root?.message ?? form.formState.errors.columns?.message;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="flex flex-col gap-8">
        <section className="grid gap-4 rounded-xl border bg-card p-4 sm:p-6 md:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("form.name")}</FormLabel>
                <FormControl>
                  <Input placeholder={t("form.namePlaceholder")} className="h-10" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="date_format"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("form.dateFormat")}</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger className="h-10" aria-label={t("form.dateFormatAria")}>
                      <SelectValue />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {DateFormatFormOptions.map((option) => (
                      <SelectItem key={option.id} value={option.id}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormDescription>{t("form.dateFormatHint")}</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem className="md:col-span-2">
                <FormLabel>{t("form.notes")}</FormLabel>
                <FormControl>
                  <Textarea rows={2} placeholder={t("form.notesPlaceholder")} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </section>

        <section className="flex flex-col gap-3" aria-labelledby="columns-heading">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 id="columns-heading" className="text-2xl text-ink">
                {t("form.columns")}
              </h2>
              <p className="text-sm text-muted-foreground">{t("form.columnsHint")}</p>
            </div>
            <span className="text-sm text-muted-foreground tabular-nums">{columns.fields.length} / 80</span>
          </div>

          {columnsError && (
            <p role="alert" className="text-sm font-medium text-destructive">
              {columnsError}
            </p>
          )}

          <ol className="flex flex-col gap-3">
            {columns.fields.map((column, index) => {
              const type = form.watch(`columns.${index}.type`) as ColumnType;
              return (
                <li key={column.fieldKey} className="rounded-xl border bg-card p-4" data-testid="template-column">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{t("form.column", { number: index + 1 })}</span>
                    <div className="flex items-center gap-1">
                      <Button type="button" variant="ghost" size="icon" className="size-8" disabled={index === 0} onClick={() => columns.move(index, index - 1)} aria-label={t("form.moveUp", { number: index + 1 })}>
                        <ArrowUp aria-hidden="true" />
                      </Button>
                      <Button type="button" variant="ghost" size="icon" className="size-8" disabled={index === columns.fields.length - 1} onClick={() => columns.move(index, index + 1)} aria-label={t("form.moveDown", { number: index + 1 })}>
                        <ArrowDown aria-hidden="true" />
                      </Button>
                      <Button type="button" variant="ghost" size="icon" className="size-8 text-destructive hover:text-destructive" disabled={columns.fields.length === 1} onClick={() => columns.remove(index)} aria-label={t("form.remove", { number: index + 1 })}>
                        <Trash2 aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1.4fr)_auto]">
                    <FormField
                      control={form.control}
                      name={`columns.${index}.name`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("form.header")}</FormLabel>
                          <FormControl>
                            <Input
                              placeholder={t("form.headerPlaceholder")}
                              className="h-10"
                              {...field}
                              onBlur={() => {
                                field.onBlur();
                                void suggestFor(index);
                              }}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name={`columns.${index}.type`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("form.type")}</FormLabel>
                          <Select value={field.value} onValueChange={field.onChange}>
                            <FormControl>
                              <SelectTrigger className="h-10" aria-label={t("form.typeAria", { number: index + 1 })}>
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {ColumnTypeFormOptions.map((option) => (
                                <SelectItem key={option.id} value={option.id}>
                                  {option.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormDescription className="text-xs">{ColumnTypeDescriptionOptions[type]}</FormDescription>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name={`columns.${index}.semantic`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("form.meaning")}</FormLabel>
                          <Select value={field.value} onValueChange={field.onChange}>
                            <FormControl>
                              <SelectTrigger className="h-10" aria-label={t("form.meaningAria", { number: index + 1 })}>
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {ColumnSemanticFormOptions.map((option) => (
                                <SelectItem key={option.id} value={option.id}>
                                  {option.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name={`columns.${index}.required`}
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center gap-2 space-y-0 sm:col-span-2 lg:col-span-1 lg:flex-col lg:items-start lg:gap-3">
                          <FormLabel className="lg:mt-0.5">{t("form.required")}</FormLabel>
                          <FormControl>
                            <Switch checked={field.value} onCheckedChange={field.onChange} aria-label={t("form.requiredAria", { number: index + 1 })} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name={`columns.${index}.description`}
                      render={({ field }) => (
                        <FormItem className="sm:col-span-2 lg:col-span-4">
                          <FormLabel>{t("form.instruction")}</FormLabel>
                          <FormControl>
                            <Input placeholder={t("form.instructionPlaceholder")} className="h-10" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </li>
              );
            })}
          </ol>

          <Button type="button" variant="outline" className="h-10 self-start" disabled={columns.fields.length >= 80} onClick={() => columns.append({ ...EMPTY_COLUMN }, { shouldFocus: true })}>
            <Plus aria-hidden="true" />
            {t("form.addColumn")}
          </Button>
        </section>

        <div className="sticky bottom-0 z-10 -mx-4 flex flex-col-reverse gap-2 border-t bg-background/95 px-4 py-3 backdrop-blur sm:mx-0 sm:flex-row sm:justify-end sm:rounded-xl sm:border sm:px-4">
          <Button type="button" variant="outline" className="h-10" onClick={onCancel} disabled={isSaving}>
            {t("form.cancel")}
          </Button>
          <Button type="submit" className="h-10" loading={isSaving}>
            {submitLabel}
          </Button>
        </div>
      </form>
    </Form>
  );
}
