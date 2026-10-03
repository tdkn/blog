"use client";

import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import type { ComponentPropsWithoutRef } from "react";

import { setThemePreference, useThemePreference } from "~/hooks/use-theme-preference";
import type { ThemePreference } from "~/lib/theme";
import { cn } from "~/lib/utils";

const options: { icon: typeof SunIcon; label: string; value: ThemePreference }[] = [
  { icon: MonitorIcon, label: "System", value: "system" },
  { icon: SunIcon, label: "Light", value: "light" },
  { icon: MoonIcon, label: "Dark", value: "dark" },
];

const ThemeToggle = ({ className, ...otherProps }: ComponentPropsWithoutRef<"fieldset">) => {
  const preference = useThemePreference();

  return (
    <fieldset
      className={cn("inline-flex gap-0.5 rounded-md bg-muted p-1", className)}
      {...otherProps}
    >
      <legend className="sr-only">Theme</legend>
      {options.map(({ icon: Icon, label, value }) => (
        <button
          aria-pressed={preference === value}
          className="inline-flex h-8 items-center gap-1.5 rounded-sm px-2.5 text-[13px] leading-none font-semibold text-subtle transition-colors duration-120 ease-soft outline-offset-0 hover:text-foreground aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-[0_0_0_1px_var(--border)] pointer-coarse:h-11"
          key={value}
          onClick={() => {
            setThemePreference(value);
          }}
          type="button"
        >
          <Icon aria-hidden="true" className="size-3.5" />
          {label}
        </button>
      ))}
    </fieldset>
  );
};

export { ThemeToggle };
