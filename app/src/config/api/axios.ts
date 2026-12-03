import axios from "axios";
import { getAuthStoreState } from "@/stores/auth";
import { isTokenExpired } from "@/lib/token";
import { environments } from "@/config/environments";
import { ApiRoutes } from "@/config/api/routes";

const axiosInstance = axios.create({
  baseURL: environments.API_URL,
  headers: { "Content-Type": "application/json" },
});

axiosInstance.interceptors.request.use((config) => {
  const authState = getAuthStoreState();

  if (authState.access_token && authState.expires_in && isTokenExpired(authState.expires_in)) {
    authState.logout();
    return Promise.reject(new Error("Your session has expired. Please sign in again."));
  }

  if (authState.access_token) {
    config.headers.Authorization = `Bearer ${authState.access_token}`;
  }
  return config;
});

// A revoked or expired session signs the user out (but not for the sign-in call itself).
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const url: string = error?.config?.url ?? "";
    const authState = getAuthStoreState();
    if (error?.response?.status === 401 && authState.access_token && !url.startsWith(ApiRoutes.auth.login)) {
      authState.logout();
    }
    return Promise.reject(error);
  },
);

export default axiosInstance;
