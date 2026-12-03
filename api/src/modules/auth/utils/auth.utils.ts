import type { TransformFnParams } from 'class-transformer';

/** class-transformer helper: trims and lower-cases an email address. */
export function normalizeEmail({ value }: TransformFnParams): unknown {
  return typeof value === 'string' ? value.trim().toLowerCase() : value;
}
