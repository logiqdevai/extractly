import { describe, expect, it, vi } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "@/test/render";
import { SignInSchema } from "../../validation-schemas/auth";
import SignInPage from ".";

const mutate = vi.fn();
vi.mock("@/features/auth/hooks/use-auth", () => ({
  useSignin: () => ({ mutate, isPending: false }),
}));

describe("SignInSchema", () => {
  it("needs a valid email and a password", () => {
    expect(SignInSchema.safeParse({ email: "not-an-email", password: "x" }).success).toBe(false);
    expect(SignInSchema.safeParse({ email: "a@b.co", password: "" }).success).toBe(false);
    expect(SignInSchema.safeParse({ email: "a@b.co", password: "secret123" }).success).toBe(true);
  });
});

describe("SignInPage", () => {
  it("shows errors and does not submit an empty form", async () => {
    const user = userEvent.setup();
    renderWithProviders(<SignInPage />);
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    await waitFor(() => expect(screen.getAllByText(/./, { selector: "[id$='-form-item-message']" }).length).toBeGreaterThan(0));
    expect(mutate).not.toHaveBeenCalled();
  });

  it("submits the entered credentials", async () => {
    const user = userEvent.setup();
    renderWithProviders(<SignInPage />);
    await user.type(screen.getByLabelText("Email"), "accountant@example.com");
    await user.type(screen.getByLabelText("Password"), "secret123");
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    await waitFor(() => expect(mutate).toHaveBeenCalledWith({ email: "accountant@example.com", password: "secret123" }));
  });
});
