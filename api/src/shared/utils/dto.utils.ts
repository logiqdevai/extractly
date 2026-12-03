import type { TransformFnParams } from 'class-transformer';

/** class-transformer helper: trims strings, leaves anything else for the validators to reject. */
export function trimString({ value }: TransformFnParams): unknown {
  return typeof value === 'string' ? value.trim() : value;
}
