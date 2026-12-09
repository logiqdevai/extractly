import { Link, Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LanguageSelector } from "@/components/layout/language-selector";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Wordmark } from "@/components/ui/wordmark";
import { Routes } from "@/routes/routes";

/** Signed-in shell: sidebar on desktop, a top bar with a menu button on phones. */
export default function AppLayout() {
  const { t } = useTranslation("layout");
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="min-w-0 bg-background">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur md:hidden">
          <SidebarTrigger className="size-10" aria-label={t("openMenu")} />
          <Link to={Routes.dashboard} aria-label={t("home")}>
            <Wordmark />
          </Link>
          <LanguageSelector className="ml-auto w-36" />
        </header>
        <div className="hidden h-12 items-center px-4 md:flex">
          <SidebarTrigger aria-label={t("toggleSidebar")} />
        </div>
        <main className="mx-auto flex w-full min-w-0 max-w-7xl flex-1 flex-col gap-6 px-4 pb-16 pt-4 sm:px-6 md:pt-0 lg:px-8">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
