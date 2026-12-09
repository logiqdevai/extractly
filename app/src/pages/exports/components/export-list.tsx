import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Download, FileSpreadsheet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDownloadExport } from "@/features/exports/hooks/use-exports";
import type { ExportRecord } from "@/features/exports/interfaces/exports.interfaces";
import { formatDateTime } from "@/lib/date";
import { Routes } from "@/routes/routes";

interface ExportListProps {
  exports: ExportRecord[];
  /** Show which batch each export came from. */
  showBatch?: boolean;
}

/** Saved exports. Each download rebuilds the Excel file from the saved snapshot. */
export function ExportList({ exports, showBatch }: ExportListProps) {
  const { t } = useTranslation("exports");
  const download = useDownloadExport();
  return (
    <ul className="divide-y rounded-xl border bg-card">
      {exports.map((record) => (
        <li key={record.id} className="flex items-center gap-3 p-3 sm:px-4">
          <FileSpreadsheet className="size-5 shrink-0 text-success" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-ink">{record.file_name}</p>
            <p className="truncate text-xs text-muted-foreground">
              {t("list.records", { count: record.record_count })} · {formatDateTime(record.created_at)}
              {showBatch && (
                <>
                  {" · "}
                  <Link to={Routes.batches.export(record.batch_id)} className="hover:text-ink hover:underline">
                    {record.batch_name}
                  </Link>
                </>
              )}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="h-9 shrink-0"
            onClick={() => download.mutate(record)}
            loading={download.isPending && download.variables?.id === record.id}
            aria-label={t("list.downloadFile", { fileName: record.file_name })}
          >
            <Download aria-hidden="true" />
            <span className="hidden sm:inline">{t("list.download")}</span>
          </Button>
        </li>
      ))}
    </ul>
  );
}
