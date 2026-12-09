import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { ExternalLink, FileWarning } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getDropdownOptionLabel } from "@/lib/dropdown-option-label.utils";
import { PageTextSourceOptions } from "@/config/constants/dropdowns/documents/page-text-source.options";
import { splitForHighlight } from "@/features/documents/utils/field-format";
import type { DocumentDetail } from "@/features/documents/interfaces/documents.interfaces";
import { useLocalFilesStore } from "@/stores/local-files";
import { cn } from "@/lib/utils";

const Views = {
  ORIGINAL: "original",
  TEXT: "text",
} as const;
type View = (typeof Views)[keyof typeof Views];

interface DocumentPreviewProps {
  document: DocumentDetail;
  /** Page of the field being looked at. */
  page: number | null;
  /** Value of the field being looked at; highlighted in the page text. */
  highlight: string | null;
}

/** Original file from this device's memory when we have it, otherwise the stored page text. */
export function DocumentPreview({ document, page, highlight }: DocumentPreviewProps) {
  const { t } = useTranslation("batches");
  useTranslation("shared");
  const file = useLocalFilesStore((state) => state.files[document.id]);
  const [url, setUrl] = useState<string | null>(null);
  const kind = file ? (file.type === "application/pdf" || /\.pdf$/i.test(file.name) ? "pdf" : file.type.startsWith("image/") ? "image" : "other") : null;
  const [view, setView] = useState<View>(Views.ORIGINAL);

  useEffect(() => {
    if (!file || kind === "other") {
      setUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    setUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file, kind]);

  const showOriginal = !!url && view === Views.ORIGINAL;
  const pages = useMemo(() => (page ? [...document.pages].sort((a, b) => (a.page_number === page ? -1 : b.page_number === page ? 1 : a.page_number - b.page_number)) : document.pages), [document.pages, page]);

  return (
    <div className="flex min-h-0 flex-col gap-2">
      {url && (
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex rounded-lg bg-surface-card p-1 text-sm" role="group" aria-label={t("preview.groupAria")}>
            {[
              { id: Views.ORIGINAL, label: t("preview.original") },
              { id: Views.TEXT, label: t("preview.text") },
            ].map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={view === option.id}
                onClick={() => setView(option.id)}
                className={cn("rounded-md px-3 py-1 font-medium transition-colors", view === option.id ? "bg-background text-ink shadow-sm" : "text-muted-foreground hover:text-ink")}
              >
                {option.label}
              </button>
            ))}
          </div>
          {kind === "pdf" && (
            <Button variant="ghost" size="sm" asChild>
              <a href={page ? `${url}#page=${page}` : url} target="_blank" rel="noreferrer">
                <ExternalLink aria-hidden="true" />
                {t("preview.open")}
              </a>
            </Button>
          )}
        </div>
      )}

      {showOriginal ? (
        kind === "pdf" ? (
          <iframe key={page ?? 0} src={`${url}#page=${page ?? 1}&view=FitH`} title={t("preview.originalTitle", { name: document.file_name })} className="h-[60dvh] w-full rounded-lg border bg-white lg:h-[70dvh]" />
        ) : (
          <div className="max-h-[70dvh] overflow-auto rounded-lg border bg-white">
            <img src={url} alt={t("preview.originalTitle", { name: document.file_name })} className="w-full" />
          </div>
        )
      ) : (
        <>
          {!file && (
            <p className="flex items-start gap-2 rounded-lg bg-surface-card p-3 text-xs text-body">
              <FileWarning className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              {t("preview.notOnDevice")}
            </p>
          )}
          {pages.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t("preview.noText")}</p>
          ) : (
            <div className="flex max-h-[60dvh] flex-col gap-3 overflow-y-auto lg:max-h-[70dvh]">
              {pages.map((item) => (
                <section key={item.page_number} className={cn("rounded-lg border bg-white p-3", item.page_number === page && "border-primary/50")} aria-label={t("preview.pageAria", { page: item.page_number })}>
                  <p className="mb-2 text-xs text-muted-foreground">
                    {t("preview.pageLabel", { page: item.page_number })} · {getDropdownOptionLabel(PageTextSourceOptions, item.source)}
                  </p>
                  <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-ink">
                    {splitForHighlight(item.text, highlight ?? "").map((part, index) =>
                      part.match ? (
                        <mark key={index} className="rounded bg-warning/40 px-0.5 text-ink">
                          {part.text}
                        </mark>
                      ) : (
                        part.text
                      ),
                    )}
                  </pre>
                </section>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
