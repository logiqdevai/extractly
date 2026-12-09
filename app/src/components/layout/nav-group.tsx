import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "@/components/ui/sidebar";
import type { NavGroup as NavGroupProps } from "./types";
import { isNavLinkActive } from "./utils/nav-link.utils";

export function NavGroup({ title, items }: NavGroupProps) {
  const { t } = useTranslation("layout");
  const { pathname } = useLocation();
  const { setOpenMobile } = useSidebar();

  return (
    <SidebarGroup>
      <SidebarGroupLabel>{t(title)}</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => (
          <SidebarMenuItem key={item.url}>
            <SidebarMenuButton asChild isActive={isNavLinkActive(pathname, item)} tooltip={t(item.title)} size="lg" className="h-10">
              <Link to={item.url} onClick={() => setOpenMobile(false)}>
                <item.icon />
                <span>{t(item.title)}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
