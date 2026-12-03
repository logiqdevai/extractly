import { cn } from "@/lib/utils";
import type { BatchCounts } from "@/features/batches/interfaces/batches.interfaces";

interface BatchProgressBarProps {
  counts: BatchCounts;
  className?: string;
}

/** One bar split into ready / needs review / failed / in progress, with an accessible summary. */
export function BatchProgressBar({ counts, className }: BatchProgressBarProps) {
  const total = Math.max(counts.total, 1);
  const segments = [
    { key: "ready", value: counts.completed, className: "bg-success" },
    { key: "review", value: counts.needs_review, className: "bg-warning" },
    { key: "failed", value: counts.failed, className: "bg-destructive" },
    { key: "active", value: counts.processing, className: "animate-pulse bg-primary" },
  ];
  const percent = Math.round((counts.processed / total) * 100);

  return (
    <div
      role="progressbar"
      aria-label="Processing progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={counts.total ? percent : 0}
      aria-valuetext={`${counts.processed} of ${counts.total} documents processed`}
      className={cn("flex h-2 w-full overflow-hidden rounded-full bg-surface-card", className)}
    >
      {counts.total > 0 &&
        segments.map((segment) =>
          segment.value > 0 ? <div key={segment.key} className={cn("h-full transition-[width] duration-500", segment.className)} style={{ width: `${(segment.value / total) * 100}%` }} /> : null,
        )}
    </div>
  );
}
