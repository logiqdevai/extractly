import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useUpdateField } from "@/features/documents/hooks/use-documents";
import { editableFieldValue, formatFieldValue, inputModeFor, placeholderFor } from "@/features/documents/utils/field-format";
import { IssueCodes, IssueSeverities, type DocumentField, type DocumentIssue } from "@/features/documents/interfaces/documents.interfaces";
import type { BatchColumn } from "@/features/batches/interfaces/batches.interfaces";
import type { DateFormat } from "@/features/templates/interfaces/templates.interfaces";

interface EditableCellProps {
  documentId: string;
  recordId: string;
  column: BatchColumn;
  field: DocumentField | undefined;
  issues: DocumentIssue[];
  dateFormat: DateFormat;
  /** Rows still being read (or that failed) have nothing to edit. */
  readOnly?: boolean;
  readOnlyReason?: string;
}

/** A spreadsheet-like cell: click or press Enter to edit, Enter or leaving the cell saves, Escape cancels. */
export function EditableCell({ documentId, recordId, column, field, issues, dateFormat, readOnly, readOnlyReason }: EditableCellProps) {
  const { t } = useTranslation("batches");
  const update = useUpdateField(documentId, recordId);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const original = editableFieldValue(column.type, field?.value, dateFormat);
  const display = formatFieldValue(column.type, field?.value, dateFormat);
  const hasError = issues.some((issue) => issue.severity === IssueSeverities.ERROR);
  const hasWarning = !hasError && issues.length > 0;

  useEffect(() => {
    if (editing) inputRef.current?.select();
  }, [editing]);

  const start = () => {
    if (readOnly) return;
    setDraft(original);
    setEditing(true);
  };

  const finish = (save: boolean) => {
    setEditing(false);
    if (save && draft.trim() !== original.trim()) update.mutate({ columnKey: column.key, value: draft.trim() === "" ? null : draft.trim() });
    requestAnimationFrame(() => buttonRef.current?.focus());
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      finish(true);
    } else if (event.key === "Escape") {
      event.preventDefault();
      finish(false);
    }
  };

  if (editing) {
    return (
      <input
        ref={inputRef}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={() => finish(true)}
        onKeyDown={onKeyDown}
        inputMode={inputModeFor(column.type)}
        placeholder={placeholderFor(column.type, dateFormat)}
        aria-label={t("cell.editAria", { name: column.name })}
        className="h-9 w-full min-w-0 rounded-md border border-primary bg-background px-2 text-sm text-ink outline-none ring-2 ring-primary/20"
      />
    );
  }

  const title = issues.map((issue) => issue.message).join(" · ") || (readOnly ? readOnlyReason : undefined);
  const lowConfidence = issues.some((issue) => issue.code === IssueCodes.LOW_CONFIDENCE);

  const button = (
    <button
      ref={buttonRef}
      type="button"
      onClick={start}
      onKeyDown={(event) => {
        if (event.key === "F2") start();
      }}
      aria-label={`${t("cell.valueAria", { name: column.name, value: display || t("cell.empty") })}${title ? `. ${title}` : ""}${readOnly ? "" : `. ${t("cell.pressEnter")}`}`}
      aria-disabled={readOnly}
      className={cn(
        "flex h-9 w-full min-w-0 items-center rounded-md border border-transparent px-2 text-left text-sm tabular-nums transition-colors",
        !readOnly && "hover:border-input hover:bg-background focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30",
        readOnly && "cursor-default",
        hasError && "border-destructive/40 bg-destructive/5",
        hasWarning && "border-warning/50 bg-warning/10",
        update.isPending && "opacity-60",
      )}
    >
      <span className={cn("truncate", !display && "text-muted-foreground", lowConfidence && "underline decoration-warning decoration-dotted underline-offset-4", field?.is_edited && "text-primary-active")}>
        {display || (column.required ? t("cell.missing") : "—")}
      </span>
    </button>
  );

  if (!title) return button;
  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent className="max-w-xs">{title}</TooltipContent>
    </Tooltip>
  );
}
