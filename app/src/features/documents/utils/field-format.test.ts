import { describe, expect, it } from "vitest";
import { editableFieldValue, formatFieldValue, placeholderFor, splitForHighlight } from "./field-format";
import { ColumnTypes, DateFormats } from "@/features/templates/interfaces/templates.interfaces";

describe("formatFieldValue", () => {
  it("shows ISO dates in the batch's date format", () => {
    expect(formatFieldValue(ColumnTypes.DATE, "2026-11-05", DateFormats.DD_MM_YYYY)).toBe("05/11/2026");
    expect(formatFieldValue(ColumnTypes.DATE, "2026-11-05", DateFormats.MM_DD_YYYY)).toBe("11/05/2026");
    expect(formatFieldValue(ColumnTypes.DATE, "2026-11-05", DateFormats.YYYY_MM_DD)).toBe("2026-11-05");
  });

  it("leaves values that didn't parse as they are", () => {
    expect(formatFieldValue(ColumnTypes.DATE, "next Tuesday", DateFormats.DD_MM_YYYY)).toBe("next Tuesday");
  });

  it("adds a percent sign to percentages and nothing to empty cells", () => {
    expect(formatFieldValue(ColumnTypes.PERCENTAGE, "24", DateFormats.DD_MM_YYYY)).toBe("24%");
    expect(formatFieldValue(ColumnTypes.AMOUNT, null, DateFormats.DD_MM_YYYY)).toBe("");
  });

  it("edits dates in the same format the server reads them back with", () => {
    expect(editableFieldValue(ColumnTypes.DATE, "2026-01-31", DateFormats.DD_MM_YYYY)).toBe("31/01/2026");
    expect(editableFieldValue(ColumnTypes.AMOUNT, "1234.50", DateFormats.DD_MM_YYYY)).toBe("1234.50");
    expect(placeholderFor(ColumnTypes.DATE, DateFormats.MM_DD_YYYY)).toBe("MM/DD/YYYY");
  });
});

describe("splitForHighlight", () => {
  it("marks every case-insensitive match", () => {
    expect(splitForHighlight("Total 120.00 EUR, total due", "total")).toEqual([
      { text: "Total", match: true },
      { text: " 120.00 EUR, ", match: false },
      { text: "total", match: true },
      { text: " due", match: false },
    ]);
  });

  it("ignores one-character searches", () => {
    expect(splitForHighlight("abc", "a")).toEqual([{ text: "abc", match: false }]);
  });

  it("treats special characters literally", () => {
    expect(splitForHighlight("Amount (net): 5", "(net)").filter((part) => part.match)).toHaveLength(1);
  });
});
