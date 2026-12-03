import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { MailCheck } from "lucide-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useForgotPassword } from "@/features/auth/hooks/use-auth";
import { Routes } from "@/routes/routes";
import { ForgotPasswordSchema, type ForgotPasswordFormValues } from "../../validation-schemas/auth";
import { AuthCard } from "../../components/auth-card";

export default function ForgotPasswordPage() {
  const forgot = useForgotPassword();
  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(ForgotPasswordSchema),
    defaultValues: { email: "" },
  });

  return (
    <AuthCard
      title="Reset your password"
      description="We'll email you a link to choose a new one."
      footer={
        <Link to={Routes.auth.sign_in} className="font-medium text-primary hover:underline">
          Back to sign in
        </Link>
      }
    >
      {forgot.isSuccess ? (
        <div className="flex flex-col items-center gap-3 py-4 text-center" role="status">
          <MailCheck className="size-8 text-success" aria-hidden="true" />
          <p className="text-sm text-body">{forgot.data.message}</p>
          <p className="text-xs text-muted-foreground">The link works for one hour.</p>
        </div>
      ) : (
        <Form {...form}>
          <form onSubmit={form.handleSubmit((values) => forgot.mutate(values))} className="grid gap-4" noValidate>
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" autoComplete="email" inputMode="email" placeholder="you@example.com" className="h-10" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="h-10" loading={forgot.isPending}>
              Send reset link
            </Button>
          </form>
        </Form>
      )}
    </AuthCard>
  );
}
