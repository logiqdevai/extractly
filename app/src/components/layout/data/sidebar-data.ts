import { IconFileSpreadsheet, IconFolders, IconLayoutDashboard, IconTableExport, IconUpload } from "@tabler/icons-react";
import { type SidebarData } from "../types";
import { Routes } from "@/routes/routes";

export const sidebarData: SidebarData = {
  navGroups: [
    {
      title: "nav.work",
      items: [
        { title: "nav.dashboard", url: Routes.dashboard, icon: IconLayoutDashboard },
        { title: "nav.newBatch", url: Routes.batches.new, icon: IconUpload },
        {
          title: "nav.batches",
          url: Routes.batches.root,
          icon: IconFolders,
          activePrefixes: [`${Routes.batches.root}/`],
          excludePaths: [Routes.batches.new],
        },
        { title: "nav.exports", url: Routes.exports, icon: IconTableExport },
      ],
    },
    {
      title: "nav.setup",
      items: [{ title: "nav.templates", url: Routes.templates.root, icon: IconFileSpreadsheet, activePrefixes: [`${Routes.templates.root}/`] }],
    },
  ],
};
