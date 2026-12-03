import { describe, expect, it, vi } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "@/test/render";
import NewBatchPage from ".";

const mutate = vi.fn();
const template = { id: "tpl-1", name: "Purchase invoices", columns: [{ id: "c1", name: "Total" }] };

vi.mock("@/features/templates/hooks/use-templates", () => ({
  useTemplates: () => ({ data: { data: [template], pagination: {} }, isLoading: false, isError: false }),
}));
vi.mock("@/features/batches/hooks/use-batches", () => ({
  useCreateBatch: () => ({ mutate, isPending: false }),
}));

describe("NewBatchPage", () => {
  it("picks the only template and creates the batch with it", async () => {
    const user = userEvent.setup();
    renderWithProviders(<NewBatchPage />, { route: "/batches/new" });
    await waitFor(() => expect(screen.getByRole("combobox", { name: "Template" })).toHaveTextContent("Purchase invoices"));
    await user.click(screen.getByRole("button", { name: "Continue to upload" }));
    await waitFor(() => expect(mutate).toHaveBeenCalled());
    expect(mutate.mock.calls[0][0]).toMatchObject({ template_id: "tpl-1" });
  });
});
