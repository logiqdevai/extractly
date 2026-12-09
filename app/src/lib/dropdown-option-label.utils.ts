import { t } from "@/i18n";

/**
 * Reads the display label for an id from an options list. Options carry either a `labelKey`
 * (translated from the `shared` namespace at call time, so call it while rendering) or a plain `label`.
 */
export function getDropdownOptionLabel<T extends string>(
  options: readonly { id: T | "all"; label?: string; labelKey?: string }[],
  id: T | null | undefined,
  fallback = "—",
): string {
  if (id === null || id === undefined) return fallback;
  const option = options.find((item) => item.id === id);
  if (!option) return fallback;
  if (option.labelKey) return t(option.labelKey, { ns: "shared" });
  return option.label ?? fallback;
}
