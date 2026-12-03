import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { Button } from "@/components/ui/button";
import { useSignup } from "@/features/auth/hooks/use-auth";
import { Routes } from "@/routes/routes";
import { SignUpSchema, type SignUpFormValues } from "../../validation-schemas/auth";
import { AuthCard } from "../../components/auth-card";

export default function SignUpPage() {
  const signUp = useSignup();
  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: { email: "", password: "", confirm_password: "" },
  });

  return (
    <AuthCard
      title="Create your account"
      description="Invoices and receipts in, a clean Excel file out."
      footer={
        <>
          Already have an account?{" "}
          <Link to={Routes.auth.sign_in} className="font-medium text-primary hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(({ email, password }) => signUp.mutate({ email, password }))} className="grid gap-4" noValidate>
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
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <PasswordInput autoComplete="new-password" className="[&_input]:h-10" {...field} />
                </FormControl>
                <FormDescription>At least 8 characters.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="confirm_password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Repeat password</FormLabel>
                <FormControl>
                  <PasswordInput autoComplete="new-password" className="[&_input]:h-10" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="mt-2 h-10" loading={signUp.isPending}>
            Create account
          </Button>
        </form>
      </Form>
    </AuthCard>
  );
}
