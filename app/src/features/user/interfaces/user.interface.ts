export const RoleTypes = {
  USER: "USER",
  ADMIN: "ADMIN",
  SUPER_ADMIN: "SUPER_ADMIN",
  SUPPORT: "SUPPORT",
} as const;

export type RoleType = (typeof RoleTypes)[keyof typeof RoleTypes];

export interface PublicUser {
  id: string;
  email: string;
  role: RoleType;
  created_at: string;
}

export interface LoggedInUser {
  user_uuid: string | null;
  email: string | null;
  role: RoleType | null;
  access_token: string | null;
  /** Token expiry as a Unix timestamp in seconds. */
  expires_in: number | null;
  full_name?: string | null;
  isLoggedIn?: boolean | null;
}
