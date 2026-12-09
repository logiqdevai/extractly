import { useTranslation } from "react-i18next";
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
  const { t } = useTranslation("auth");
  const signUp = useSignup();
  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: { email: "", password: "", confirm_password: "" },
  });

  return (
    <AuthCard
      title={t("signUp.title")}
      description={t("signUp.description")}
      footer={
        <>
          {t("signUp.haveAccount")}{" "}
          <Link to={Routes.auth.sign_in} className="font-medium text-primary hover:underline">
            {t("signUp.signIn")}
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
                <FormLabel>{t("fields.email")}</FormLabel>
                <FormControl>
                  <Input type="email" autoComplete="email" inputMode="email" placeholder={t("fields.emailPlaceholder")} className="h-10" {...field} />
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
                <FormLabel>{t("fields.password")}</FormLabel>
                <FormControl>
                  <PasswordInput autoComplete="new-password" className="[&_input]:h-10" {...field} />
                </FormControl>
                <FormDescription>{t("signUp.passwordHint")}</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="confirm_password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("fields.repeatPassword")}</FormLabel>
                <FormControl>
                  <PasswordInput autoComplete="new-password" className="[&_input]:h-10" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="mt-2 h-10" loading={signUp.isPending}>
            {t("signUp.submit")}
          </Button>
        </form>
      </Form>
    </AuthCard>
  );
}
