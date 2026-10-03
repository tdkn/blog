import { useSyncExternalStore } from "react";

import { isThemePreference, resolveTheme, THEME_STORAGE_KEY } from "~/lib/theme";
import type { ThemePreference } from "~/lib/theme";

const THEME_CHANGE_EVENT = "theme-preference-change";

const readThemePreference = (): ThemePreference => {
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);

    return isThemePreference(value) ? value : "system";
  } catch {
    return "system";
  }
};

const subscribe = (onChange: () => void) => {
  window.addEventListener("storage", onChange);
  window.addEventListener(THEME_CHANGE_EVENT, onChange);

  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(THEME_CHANGE_EVENT, onChange);
  };
};

const getServerSnapshot = (): ThemePreference => "system";

export const useThemePreference = (): ThemePreference =>
  useSyncExternalStore(subscribe, readThemePreference, getServerSnapshot);

export const setThemePreference = (preference: ThemePreference) => {
  try {
    if (preference === "system") {
      window.localStorage.removeItem(THEME_STORAGE_KEY);
    } else {
      window.localStorage.setItem(THEME_STORAGE_KEY, preference);
    }
  } catch {
    // Storage can be unavailable (private mode, blocked site data); the choice then lasts for this page only.
  }

  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = resolveTheme(preference, prefersDark) === "dark";
  const root = document.documentElement;

  root.classList.toggle("dark", isDark);
  root.style.colorScheme = isDark ? "dark" : "light";
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
};
