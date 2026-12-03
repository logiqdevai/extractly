import { cn } from "@/lib/utils";

interface WordmarkProps {
  className?: string;
  /** Hide the text and show only the mark (collapsed sidebar). */
  compact?: boolean;
}

/** Extractly wordmark: a coral tile with an "E" and the name set in the display serif. */
export function Wordmark({ className, compact = false }: WordmarkProps) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-ink", className)}>
      <svg viewBox="0 0 32 32" aria-hidden="true" className="size-7 shrink-0">
        <rect width="32" height="32" rx="8" fill="var(--primary)" />
        <path d="M10 9h12v3H13.5v2.5H20v3h-6.5V20H22v3H10z" fill="var(--background)" />
      </svg>
      {!compact && <span className="font-display text-2xl leading-none tracking-tight">Extractly</span>}
    </span>
  );
}
