import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useSearchParams } from "react-router-dom";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { PasswordInput } from "@/components/ui/password-input";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/error-state";
import { useResetPassword } from "@/features/auth/hooks/use-auth";
import { Routes } from "@/routes/routes";
import { ResetPasswordSchema, type ResetPasswordFormValues } from "../../validation-schemas/auth";
import { AuthCard } from "../../components/auth-card";

export default function ResetPasswordPage() {
  const [params] = useSearchParams();
  const token = params.get("token") ?? "";
  const reset = useResetPassword();
  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(ResetPasswordSchema),
    defaultValues: { password: "", confirm_password: "" },
  });

  return (
    <AuthCard
      title="Choose a new password"
      description="You'll be signed out on all your devices."
      footer={
        <Link to={Routes.auth.forgot_password} className="font-medium text-primary hover:underline">
          Request a new link
        </Link>
      }
    >
      {!token ? (
        <ErrorState title="This link is incomplete" message="Open the link from the email again, or request a new one." />
      ) : (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(({ password }) => reset.mutate({ token, password }))} className="grid gap-4" noValidate>
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>New password</FormLabel>
                  <FormControl>
                    <PasswordInput autoComplete="new-password" className="[&_input]:h-10" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="confirm_password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Repeat new password</FormLabel>
                  <FormControl>
                    <PasswordInput autoComplete="new-password" className="[&_input]:h-10" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="h-10" loading={reset.isPending}>
              Save new password
            </Button>
          </form>
        </Form>
      )}
    </AuthCard>
  );
}
