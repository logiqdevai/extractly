import { useRef, useState, type DragEvent, type FC } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, FileSpreadsheet, ShieldCheck, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { usePageMetadata } from "@/hooks/use-page-metadata";
import { useImportTemplate } from "@/features/templates/hooks/use-templates";
import { Routes } from "@/routes/routes";
import { cn } from "@/lib/utils";

const ACCEPT = ".xlsx,.xls,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,text/csv";

/** Reads the headers of an Excel file the user already works with, then opens them in the editor. */
const ImportTemplatePage: FC = () => {
  const { t } = useTranslation("templates");
  usePageMetadata({ title: t("metaTitle.import") });
  const navigate = useNavigate();
  const importTemplate = useImportTemplate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const read = (file: File | undefined) => {
    if (!file) return;
    if (!/\.(xlsx|xls|csv)$/i.test(file.name)) {
      setError(t("import.invalidFile"));
      return;
    }
    setError(null);
    importTemplate.mutate(file, {
      onSuccess: (draft) => navigate(Routes.templates.new, { state: { draft } }),
      onError: (mutationError) => setError(mutationError.message),
    });
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    read(event.dataTransfer.files[0]);
  };

  return (
    <>
      <PageHeader
        eyebrow={
          <Link to={Routes.templates.root} className="inline-flex items-center gap-1 hover:text-ink">
            <ArrowLeft className="size-4" aria-hidden="true" />
            {t("import.back")}
          </Link>
        }
        title={t("import.title")}
        description={t("import.description")}
      />

      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={cn(
          "flex flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed bg-surface-soft px-6 py-14 text-center transition-colors",
          dragging && "border-primary bg-primary/5",
        )}
      >
        <div className="flex size-14 items-center justify-center rounded-full bg-surface-card text-primary">
          <FileSpreadsheet className="size-7" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <p className="font-medium text-ink">{t("import.drop")}</p>
          <p className="text-sm text-muted-foreground">{t("import.dropHint")}</p>
        </div>
        <Button className="h-10" onClick={() => inputRef.current?.click()} loading={importTemplate.isPending}>
          <Upload aria-hidden="true" />
          {importTemplate.isPending ? t("import.reading") : t("import.chooseFile")}
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPT}
          className="sr-only"
          tabIndex={-1}
          aria-label={t("import.fileLabel")}
          onChange={(event) => {
            read(event.target.files?.[0]);
            event.target.value = "";
          }}
        />
        {error && (
          <p role="alert" className="text-sm font-medium text-destructive">
            {error}
          </p>
        )}
      </div>

      <p className="flex items-start gap-2 text-sm text-muted-foreground">
        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
        {t("import.privacy")}
      </p>
    </>
  );
};

export default ImportTemplatePage;
