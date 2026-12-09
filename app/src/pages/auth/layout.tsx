import { Link, Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LanguageSelector } from "@/components/layout/language-selector";
import { Wordmark } from "@/components/ui/wordmark";
import { Routes } from "@/routes/routes";

export default function AuthLayout() {
  const { t } = useTranslation("auth");
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="flex h-16 items-center justify-between px-4 sm:px-8">
        <Link to={Routes.auth.sign_in} aria-label="Extractly">
          <Wordmark />
        </Link>
        <LanguageSelector className="w-36" />
      </header>
      <main className="flex flex-1 justify-center px-4 pb-12 pt-6 sm:pt-12">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </main>
      <footer className="px-4 pb-6 text-center text-xs text-muted-foreground">
        {t("footer")}
      </footer>
    </div>
  );
}
