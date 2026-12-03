import { useRef, useState, type DragEvent, type FC } from "react";
import { Link, useNavigate } from "react-router-dom";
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
  usePageMetadata({ title: "Import template · Extractly" });
  const navigate = useNavigate();
  const importTemplate = useImportTemplate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const read = (file: File | undefined) => {
    if (!file) return;
    if (!/\.(xlsx|xls|csv)$/i.test(file.name)) {
      setError("Choose an Excel (.xlsx, .xls) or CSV file.");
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
            Templates
          </Link>
        }
        title="Import from Excel"
        description="Use a spreadsheet you already have. We read the header row and suggest a type for every column. You check them before saving."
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
          <p className="font-medium text-ink">Drop your Excel file here</p>
          <p className="text-sm text-muted-foreground">.xlsx, .xls or .csv. The first row with text is used as headers.</p>
        </div>
        <Button className="h-10" onClick={() => inputRef.current?.click()} loading={importTemplate.isPending}>
          <Upload aria-hidden="true" />
          {importTemplate.isPending ? "Reading…" : "Choose file"}
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPT}
          className="sr-only"
          tabIndex={-1}
          aria-label="Excel file"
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
        Only the column headers are kept. The file itself is read in memory and never stored.
      </p>
    </>
  );
};

export default ImportTemplatePage;
