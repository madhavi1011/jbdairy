import { ADMIN_STORAGE_KEYS } from "./admin-data";

export const ADMIN_USERNAME = "admin";
export const ADMIN_EMAIL = "admin@jaybhavanidairy.com";
export const ADMIN_PASSWORD = "admin123";

export function isAdminAuthed(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(ADMIN_STORAGE_KEYS.auth) === "true";
}

export function setAdminAuthed(value: boolean) {
  if (value) {
    localStorage.setItem(ADMIN_STORAGE_KEYS.auth, "true");
  } else {
    localStorage.removeItem(ADMIN_STORAGE_KEYS.auth);
  }
}
