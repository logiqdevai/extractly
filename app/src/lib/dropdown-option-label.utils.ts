/** Reads the display label for an id from a `{ id, label }[]` options list. */
export function getDropdownOptionLabel<T extends string>(options: readonly { id: T | "all"; label: string }[], id: T | null | undefined, fallback = "—"): string {
  if (id === null || id === undefined) return fallback;
  return options.find((option) => option.id === id)?.label ?? fallback;
}
