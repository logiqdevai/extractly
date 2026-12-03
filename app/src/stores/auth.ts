import type { LoggedInUser } from "@/features/user/interfaces/user.interface";
import { Routes } from "@/routes/routes";
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

interface AuthStore extends LoggedInUser {
  login(user: LoggedInUser): void;
  /** Clears the session; `redirect` sends the browser to the sign-in page. */
  logout(redirect?: boolean): void;
}

const signedOut: LoggedInUser = {
  isLoggedIn: false,
  user_uuid: null,
  role: null,
  full_name: "",
  email: null,
  access_token: null,
  expires_in: null,
};

const STORE_KEY = "auth";

export const useAuthStore = create<AuthStore>()(
  devtools(
    persist(
      (set) => ({
        ...signedOut,
        login: (user) => set((state) => ({ ...state, ...user, isLoggedIn: true })),
        logout: (redirect = true) => {
          set(signedOut);
          if (redirect && !window.location.pathname.startsWith(Routes.auth.root)) {
            window.location.href = Routes.auth.sign_in;
          }
        },
      }),
      { name: STORE_KEY },
    ),
  ),
);

export const getAuthStoreState = () => useAuthStore.getState();
