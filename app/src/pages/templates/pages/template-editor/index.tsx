import { useMemo, useState, type FC } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { ErrorState } from "@/components/ui/error-state";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import UnsavedChangesDialog from "@/components/ui/unsaved-changes-dialog";
import { usePageMetadata } from "@/hooks/use-page-metadata";
import { useBeforeUnload } from "@/hooks/use-before-unload";
import { useUnsavedChangesGuard } from "@/hooks/use-unsaved-changes-guard";
import { useCreateTemplate, useTemplate, useUpdateTemplate } from "@/features/templates/hooks/use-templates";
import { DateFormats, type ColumnSemantic, type ColumnType, type DateFormat, type Template, type TemplateDraft } from "@/features/templates/interfaces/templates.interfaces";
import type { TemplateFormValues } from "@/features/templates/validation-schemas/template.schema";
import { Routes } from "@/routes/routes";
import { EMPTY_COLUMN } from "@/features/templates/utils/template-columns";
import { TemplateForm } from "../../components/template-form";

interface EditorLocationState {
  draft?: TemplateDraft;
}

function fromTemplate(template: Template): TemplateFormValues {
  return {
    name: template.name,
    description: template.description ?? "",
    date_format: template.date_format,
    columns: template.columns.map((column) => ({
      id: column.id,
      name: column.name,
      type: column.type,
      semantic: column.semantic,
      required: column.required,
      description: column.description ?? "",
    })),
  };
}

function fromDraft(draft: TemplateDraft | undefined): TemplateFormValues {
  return {
    name: draft?.name ?? "",
    description: "",
    date_format: DateFormats.DD_MM_YYYY,
    columns: draft?.columns.length
      ? draft.columns.map((column) => ({ name: column.name, type: column.type, semantic: column.semantic, required: column.required, description: column.description ?? "" }))
      : [{ ...EMPTY_COLUMN }],
  };
}

function toDto(values: TemplateFormValues) {
  return {
    name: values.name.trim(),
    description: values.description.trim() || null,
    date_format: values.date_format as DateFormat,
    columns: values.columns.map((column) => ({
      ...(column.id ? { id: column.id } : {}),
      name: column.name.trim(),
      type: column.type as ColumnType,
      semantic: column.semantic as ColumnSemantic,
      required: column.required,
      description: column.description.trim() || null,
    })),
  };
}

/** Create a template, edit one, or review the columns read from an imported Excel file. */
const TemplateEditorPage: FC = () => {
  const { t } = useTranslation("templates");
  const { templateId } = useParams();
  const isEdit = !!templateId;
  const navigate = useNavigate();
  const location = useLocation();
  const draft = (location.state as EditorLocationState | null)?.draft;
  usePageMetadata({ title: t(isEdit ? "metaTitle.edit" : "metaTitle.new") });

  const template = useTemplate(templateId);
  const createTemplate = useCreateTemplate();
  const updateTemplate = useUpdateTemplate(templateId ?? "");
  const [dirty, setDirty] = useState(false);
  const [saved, setSaved] = useState(false);
  useBeforeUnload(dirty && !saved);

  const leave = () => navigate(Routes.templates.root);
  const { requestClose, dialogProps } = useUnsavedChangesGuard({ isDirty: dirty || (!!draft && !isEdit), onClose: leave });

  const defaultValues = useMemo(() => (isEdit ? (template.data ? fromTemplate(template.data) : null) : fromDraft(draft)), [isEdit, template.data, draft]);

  const onSubmit = (values: TemplateFormValues) => {
    const dto = toDto(values);
    const done = {
      onSuccess: () => {
        setSaved(true);
        leave();
      },
    };
    if (isEdit) updateTemplate.mutate(dto, done);
    else createTemplate.mutate(dto, done);
  };

  const title = isEdit ? template.data?.name ?? t("editor.editTitle") : draft ? t("editor.importedTitle") : t("editor.newTitle");

  return (
    <>
      <PageHeader
        eyebrow={
          <Link to={Routes.templates.root} className="inline-flex items-center gap-1 hover:text-ink">
            <ArrowLeft className="size-4" aria-hidden="true" />
            {t("editor.back")}
          </Link>
        }
        title={title}
        description={isEdit ? t("editor.editDescription") : t("editor.newDescription")}
      />

      {draft && !isEdit && draft.warnings.length > 0 && (
        <Alert>
          <AlertTriangle className="size-4" aria-hidden="true" />
          <AlertTitle>{t("editor.warningsTitle")}</AlertTitle>
          <AlertDescription>
            <ul className="list-disc space-y-0.5 pl-4">
              {draft.warnings.map((warning) => (
                <li key={warning}>{warning}</li>
              ))}
            </ul>
          </AlertDescription>
        </Alert>
      )}

      {isEdit && template.isError ? (
        <ErrorState message={template.error.message} onRetry={() => void template.refetch()} />
      ) : !defaultValues ? (
        <div className="flex flex-col gap-4" aria-hidden="true">
          <Skeleton className="h-40 rounded-xl" />
          <Skeleton className="h-44 rounded-xl" />
          <Skeleton className="h-44 rounded-xl" />
        </div>
      ) : (
        <TemplateForm
          key={templateId ?? "new"}
          defaultValues={defaultValues}
          onSubmit={onSubmit}
          onCancel={requestClose}
          onDirtyChange={setDirty}
          isSaving={createTemplate.isPending || updateTemplate.isPending}
          submitLabel={isEdit ? t("editor.saveChanges") : t("editor.saveTemplate")}
        />
      )}

      <UnsavedChangesDialog {...dialogProps} description={t("editor.unsavedDescription")} discardText={t("editor.discard")} />
    </>
  );
};

export default TemplateEditorPage;
