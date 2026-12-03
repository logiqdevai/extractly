import { isAxiosError } from "axios";

/** Turns an API error into a sentence for the user. */
export function apiErrorMessage(error: unknown, fallback: string): string {
  if (isAxiosError(error)) {
    if (!error.response) return "Can't reach the server. Check your connection and try again.";
    const data = error.response.data as { message?: string | string[] } | undefined;
    const message = Array.isArray(data?.message) ? data?.message[0] : data?.message;
    if (error.response.status === 429) return "Too many attempts. Please wait a minute and try again.";
    if (typeof message === "string" && message.trim()) return message;
  }
  if (error instanceof Error && error.message && !isAxiosError(error)) return error.message;
  return fallback;
}

/** The machine-readable `code` in an API error body, if any (e.g. FILE_REQUIRED). */
export function apiErrorCode(error: unknown): string | null {
  if (isAxiosError(error)) {
    const data = error.response?.data as { code?: string } | undefined;
    return data?.code ?? null;
  }
  return (error as { code?: string } | null)?.code ?? null;
}

/** Error thrown by services: readable message plus the API's error code and HTTP status. */
export class ServiceError extends Error {
  readonly code: string | null;
  readonly status: number | null;

  constructor(error: unknown, fallback: string) {
    super(apiErrorMessage(error, fallback));
    this.name = "ServiceError";
    this.code = apiErrorCode(error);
    this.status = isAxiosError(error) ? (error.response?.status ?? null) : null;
  }
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
