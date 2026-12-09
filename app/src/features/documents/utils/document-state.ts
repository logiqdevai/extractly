import { DocumentStatuses, type DocumentRow } from "../interfaces/documents.interfaces";

/**
 * A document that failed before any text was read and does not ask for its file again: the file itself
 * cannot be read (empty, damaged, unsupported), so "Try again" or uploading the same file cannot help.
 */
export function isUnreadable(document: Pick<DocumentRow, "status" | "needs_file" | "has_text">): boolean {
  return document.status === DocumentStatuses.FAILED && !document.needs_file && !document.has_text;
}
