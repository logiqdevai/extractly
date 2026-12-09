import { beforeEach, describe, expect, it, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "@/test/render";
import { ColumnSemantics, ColumnTypes, DateFormats } from "@/features/templates/interfaces/templates.interfaces";
import { IssueCodes, IssueSeverities, type DocumentField } from "@/features/documents/interfaces/documents.interfaces";
import type { BatchColumn } from "@/features/batches/interfaces/batches.interfaces";
import { EditableCell } from "./editable-cell";

const mutate = vi.fn();
vi.mock("@/features/documents/hooks/use-documents", () => ({
  useUpdateField: () => ({ mutate, isPending: false }),
}));

const column: BatchColumn = {
  key: "11111111-1111-4111-8111-111111111111",
  name: "Invoice date",
  type: ColumnTypes.DATE,
  semantic: ColumnSemantics.DOCUMENT_DATE,
  required: true,
  description: null,
  position: 0,
};

const field: DocumentField = {
  column_key: column.key,
  value: "2026-11-05",
  ai_value: "2026-11-05",
  confidence: 0.95,
  page_number: 1,
  source_label: "Date",
  mapping_uncertain: false,
  is_edited: false,
};

function renderCell(overrides: Partial<Parameters<typeof EditableCell>[0]> = {}) {
  return renderWithProviders(<EditableCell documentId="doc-1" recordId="rec-1" column={column} field={field} issues={[]} dateFormat={DateFormats.DD_MM_YYYY} {...overrides} />);
}

describe("EditableCell", () => {
  beforeEach(() => mutate.mockReset());

  it("shows the stored date in the batch's format", () => {
    renderCell();
    expect(screen.getByRole("button", { name: /Invoice date: 05\/11\/2026/ })).toBeInTheDocument();
  });

  it("saves a changed value on Enter", async () => {
    const user = userEvent.setup();
    renderCell();
    await user.click(screen.getByRole("button", { name: /Invoice date/ }));
    const input = screen.getByRole("textbox", { name: "Invoice date, edit value" });
    expect(input).toHaveValue("05/11/2026");
    await user.clear(input);
    await user.type(input, "06/11/2026{Enter}");
    expect(mutate).toHaveBeenCalledWith({ columnKey: column.key, value: "06/11/2026" });
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
  });

  it("cancels with Escape and does not save", async () => {
    const user = userEvent.setup();
    renderCell();
    await user.click(screen.getByRole("button", { name: /Invoice date/ }));
    await user.type(screen.getByRole("textbox"), "junk{Escape}");
    expect(mutate).not.toHaveBeenCalled();
  });

  it("does not save when the value is unchanged", async () => {
    const user = userEvent.setup();
    renderCell();
    await user.click(screen.getByRole("button", { name: /Invoice date/ }));
    await user.keyboard("{Enter}");
    expect(mutate).not.toHaveBeenCalled();
  });

  it("sends null when the cell is cleared", async () => {
    const user = userEvent.setup();
    renderCell();
    await user.click(screen.getByRole("button", { name: /Invoice date/ }));
    await user.clear(screen.getByRole("textbox"));
    await user.keyboard("{Enter}");
    expect(mutate).toHaveBeenCalledWith({ columnKey: column.key, value: null });
  });

  it("marks a missing required value and its issue", () => {
    renderCell({
      field: { ...field, value: null },
      issues: [{ code: IssueCodes.REQUIRED_MISSING, severity: IssueSeverities.ERROR, column_key: column.key, message: "Invoice date is required" }],
    });
    const cell = screen.getByRole("button", { name: /Invoice date: empty\. Invoice date is required/ });
    expect(cell).toHaveTextContent("Missing");
    expect(cell.className).toContain("border-destructive");
  });

  it("can't be edited when read-only", async () => {
    const user = userEvent.setup();
    renderCell({ readOnly: true, readOnlyReason: "Still reading" });
    await user.click(screen.getByRole("button", { name: /Invoice date/ }));
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
  });
});
