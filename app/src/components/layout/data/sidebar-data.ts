import { IconFileSpreadsheet, IconFolders, IconLayoutDashboard, IconTableExport, IconUpload } from "@tabler/icons-react";
import { type SidebarData } from "../types";
import { Routes } from "@/routes/routes";

export const sidebarData: SidebarData = {
  navGroups: [
    {
      title: "Work",
      items: [
        { title: "Dashboard", url: Routes.dashboard, icon: IconLayoutDashboard },
        { title: "New batch", url: Routes.batches.new, icon: IconUpload },
        {
          title: "Batches",
          url: Routes.batches.root,
          icon: IconFolders,
          activePrefixes: [`${Routes.batches.root}/`],
          excludePaths: [Routes.batches.new],
        },
        { title: "Exports", url: Routes.exports, icon: IconTableExport },
      ],
    },
    {
      title: "Setup",
      items: [{ title: "Templates", url: Routes.templates.root, icon: IconFileSpreadsheet, activePrefixes: [`${Routes.templates.root}/`] }],
    },
  ],
};
