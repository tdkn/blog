export const THEME_STORAGE_KEY = "theme";

export const themePreferences = ["system", "light", "dark"] as const;

export type ThemePreference = (typeof themePreferences)[number];

export type Theme = Exclude<ThemePreference, "system">;

export const isThemePreference = (value: unknown): value is ThemePreference =>
  themePreferences.some((preference) => preference === value);

export const resolveTheme = (preference: ThemePreference, prefersDark: boolean): Theme => {
  if (preference === "system") {
    return prefersDark ? "dark" : "light";
  }

  return preference;
};

// Runs inline in <head> before first paint, so it cannot import the helpers above.
// Keep its logic in sync with `resolveTheme`.
export const themeScript = `(() => {
  const root = document.documentElement;
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const apply = () => {
    let preference = null;
    try {
      preference = window.localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
    } catch {}
    const isDark = preference === "dark" || (preference !== "light" && media.matches);
    root.classList.toggle("dark", isDark);
    root.style.colorScheme = isDark ? "dark" : "light";
  };
  apply();
  media.addEventListener("change", apply);
  window.addEventListener("storage", (event) => {
    if (event.key === ${JSON.stringify(THEME_STORAGE_KEY)}) {
      apply();
    }
  });
})();`;
