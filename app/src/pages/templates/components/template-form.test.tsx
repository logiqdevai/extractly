import { describe, expect, it, vi } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "@/test/render";
import { ColumnSemantics, ColumnTypes, DateFormats } from "@/features/templates/interfaces/templates.interfaces";
import { EMPTY_COLUMN } from "@/features/templates/utils/template-columns";
import type { TemplateFormValues } from "@/features/templates/validation-schemas/template.schema";
import { TemplateForm } from "./template-form";

vi.mock("@/features/templates/services/templates.services", () => ({
  getColumnSuggestion: vi.fn().mockResolvedValue({ semantic: "INVOICE_NUMBER", type: "TEXT" }),
}));

const blank: TemplateFormValues = { name: "", description: "", date_format: DateFormats.DD_MM_YYYY, columns: [{ ...EMPTY_COLUMN }] };

function renderForm(defaultValues: TemplateFormValues = blank) {
  const onSubmit = vi.fn();
  const onCancel = vi.fn();
  renderWithProviders(<TemplateForm defaultValues={defaultValues} onSubmit={onSubmit} onCancel={onCancel} isSaving={false} submitLabel="Save template" />);
  return { onSubmit, onCancel };
}

const columnCards = () => screen.getAllByTestId("template-column");

describe("TemplateForm", () => {
  it("asks for a template name and column header", async () => {
    const user = userEvent.setup();
    const { onSubmit } = renderForm();
    await user.click(screen.getByRole("button", { name: "Save template" }));
    expect(await screen.findByText("Give the template a name")).toBeInTheDocument();
    expect(screen.getByText("Give the column a name")).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("rejects two columns with the same header", async () => {
    const user = userEvent.setup();
    const { onSubmit } = renderForm({
      ...blank,
      name: "Invoices",
      columns: [
        { ...EMPTY_COLUMN, name: "Total" },
        { ...EMPTY_COLUMN, name: " total " },
      ],
    });
    await user.click(screen.getByRole("button", { name: "Save template" }));
    expect(await screen.findByText("Another column already has this name")).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("adds, reorders and removes columns, then submits them in order", async () => {
    const user = userEvent.setup();
    const { onSubmit } = renderForm({ ...blank, name: "Invoices", columns: [{ ...EMPTY_COLUMN, name: "Date", type: ColumnTypes.DATE, semantic: ColumnSemantics.DOCUMENT_DATE }] });

    await user.click(screen.getByRole("button", { name: "Add column" }));
    expect(columnCards()).toHaveLength(2);
    await user.type(within(columnCards()[1]).getByPlaceholderText("e.g. Invoice number"), "Number");
    await user.click(screen.getByRole("button", { name: "Add column" }));
    await user.type(within(columnCards()[2]).getByPlaceholderText("e.g. Invoice number"), "Scratch");

    await user.click(screen.getByRole("button", { name: "Move column 2 up" }));
    await user.click(screen.getByRole("button", { name: "Remove column 3" }));
    await user.click(screen.getByRole("button", { name: "Save template" }));

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    const values = onSubmit.mock.calls[0][0] as TemplateFormValues;
    expect(values.columns.map((column) => column.name)).toEqual(["Number", "Date"]);
    expect(values.columns[1].type).toBe(ColumnTypes.DATE);
  });

  it("suggests a meaning for a new column from its header", async () => {
    const user = userEvent.setup();
    const { onSubmit } = renderForm({ ...blank, name: "Invoices" });
    await user.type(screen.getByPlaceholderText("e.g. Invoice number"), "Invoice no");
    await user.tab();
    await waitFor(() => expect(within(columnCards()[0]).getByRole("combobox", { name: "Meaning of column 1" })).toHaveTextContent("Invoice number"));
    await user.click(screen.getByRole("button", { name: "Save template" }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalled());
    expect((onSubmit.mock.calls[0][0] as TemplateFormValues).columns[0].semantic).toBe(ColumnSemantics.INVOICE_NUMBER);
  });

  it("can't remove the last column", () => {
    renderForm();
    expect(screen.getByRole("button", { name: "Remove column 1" })).toBeDisabled();
  });

  it("calls cancel", async () => {
    const user = userEvent.setup();
    const { onCancel } = renderForm();
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onCancel).toHaveBeenCalled();
  });
});
