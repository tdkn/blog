import { describe, expect, it } from "vitest";

import { isThemePreference, resolveTheme } from "~/lib/theme";

describe(resolveTheme, () => {
  it("follows the system setting when the preference is system", () => {
    expect(resolveTheme("system", true)).toBe("dark");
    expect(resolveTheme("system", false)).toBe("light");
  });

  it("keeps an explicit preference regardless of the system setting", () => {
    expect(resolveTheme("light", true)).toBe("light");
    expect(resolveTheme("dark", false)).toBe("dark");
  });
});

describe(isThemePreference, () => {
  it("accepts only known preferences", () => {
    expect(isThemePreference("system")).toBeTruthy();
    expect(isThemePreference("dark")).toBeTruthy();
    expect(isThemePreference("sepia")).toBeFalsy();
    expect(isThemePreference(null)).toBeFalsy();
  });
});
