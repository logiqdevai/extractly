export interface NavLink {
  title: string;
  url: string;
  icon: React.ElementType;
  /** Other paths that should highlight this item (e.g. sub-pages). */
  activePrefixes?: string[];
  /** Paths that must NOT highlight this item even if they share a prefix. */
  excludePaths?: string[];
}

export interface NavGroup {
  title: string;
  items: NavLink[];
}

export interface SidebarData {
  navGroups: NavGroup[];
}
