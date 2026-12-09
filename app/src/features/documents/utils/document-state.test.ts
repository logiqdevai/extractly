import { describe, expect, it } from "vitest";
import { DocumentStatuses } from "../interfaces/documents.interfaces";
import { isUnreadable } from "./document-state";

describe("isUnreadable", () => {
  it("is true for a failed document with no text that does not need its file again", () => {
    expect(isUnreadable({ status: DocumentStatuses.FAILED, needs_file: false, has_text: false })).toBe(true);
  });

  it("is false when uploading the file again can help", () => {
    expect(isUnreadable({ status: DocumentStatuses.FAILED, needs_file: true, has_text: false })).toBe(false);
  });

  it("is false when the text was read (the AI step failed, so Try again works)", () => {
    expect(isUnreadable({ status: DocumentStatuses.FAILED, needs_file: false, has_text: true })).toBe(false);
  });

  it("is false for documents that did not fail", () => {
    expect(isUnreadable({ status: DocumentStatuses.NEEDS_REVIEW, needs_file: false, has_text: false })).toBe(false);
  });
});
