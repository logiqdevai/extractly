import type { NavLink } from "../types";

/** A sidebar link is active on its own page and on any page under one of its prefixes. */
export function isNavLinkActive(pathname: string, item: NavLink): boolean {
  if (item.excludePaths?.includes(pathname)) return false;
  if (pathname === item.url) return true;
  return !!item.activePrefixes?.some((prefix) => pathname.startsWith(prefix));
}
