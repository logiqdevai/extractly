const APP_NAME = "Extractly";
const APP_URL = import.meta.env.VITE_APP_URL ?? window.location.origin;
const API_URL = String(import.meta.env.VITE_API_URL ?? "http://localhost:3000").replace(/\/+$/, "");

export const environments = {
  APP_NAME,
  APP_URL,
  API_URL,
};
