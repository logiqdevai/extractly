import { describe, expect, it } from "vitest";
import { isAcceptedFileName, planUploadChunks } from "./upload-chunks";
import type { UploadLimits } from "../interfaces/documents.interfaces";

const MB = 1024 * 1024;
const limits: UploadLimits = { max_file_size_mb: 10, max_files_per_request: 3, max_request_size_mb: 20, accepted_types: [] };
const file = (mb: number, name = "a.pdf") => ({ name, size: Math.round(mb * MB) });

describe("planUploadChunks", () => {
  it("never puts more files in a request than allowed", () => {
    const { chunks } = planUploadChunks(Array.from({ length: 7 }, () => file(0.1)), limits);
    expect(chunks.map((chunk) => chunk.length)).toEqual([3, 3, 1]);
  });

  it("starts a new request before going over the size limit", () => {
    const { chunks } = planUploadChunks([file(9), file(9), file(9)], limits);
    // The 20 MB limit keeps 5% headroom (19 MB): two 9 MB files fit, a third does not.
    expect(chunks.map((chunk) => chunk.length)).toEqual([2, 1]);
  });

  it("sets aside files over the per-file limit and keeps the order of the rest", () => {
    const files = [file(1, "one.pdf"), file(11, "huge.pdf"), file(2, "two.pdf")];
    const { chunks, tooLarge } = planUploadChunks(files, limits);
    expect(tooLarge.map((item) => item.name)).toEqual(["huge.pdf"]);
    expect(chunks.flat().map((item) => item.name)).toEqual(["one.pdf", "two.pdf"]);
  });

  it("sends empty files so the server can explain why they are rejected", () => {
    const { chunks, tooLarge } = planUploadChunks([file(0, "empty.pdf")], limits);
    expect(tooLarge).toHaveLength(0);
    expect(chunks.flat()).toHaveLength(1);
  });

  it("handles hundreds of files", () => {
    const { chunks } = planUploadChunks(Array.from({ length: 500 }, () => file(0.5)), limits);
    expect(chunks.flat()).toHaveLength(500);
    expect(Math.max(...chunks.map((chunk) => chunk.length))).toBe(3);
  });
});

describe("isAcceptedFileName", () => {
  it.each([
    ["invoice.PDF", true],
    ["receipt.jpeg", true],
    ["sheet.xlsx", true],
    ["notes.docx", false],
    ["no-extension", false],
  ])("%s → %s", (name, expected) => expect(isAcceptedFileName(name)).toBe(expected));
});
