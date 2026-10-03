"use client";

import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";

import { CommandGroup, CommandItem } from "~/components/ui/command";
import { setThemePreference, useThemePreference } from "~/hooks/use-theme-preference";
import type { ThemePreference } from "~/lib/theme";

interface ThemeCommandsProps {
  setIsOpen: (open: boolean) => void;
}

const themeItems: {
  icon: typeof SunIcon;
  keywords: string[];
  label: string;
  value: ThemePreference;
}[] = [
  { icon: SunIcon, keywords: ["theme", "light"], label: "ライトテーマ", value: "light" },
  { icon: MoonIcon, keywords: ["theme", "dark"], label: "ダークテーマ", value: "dark" },
  {
    icon: MonitorIcon,
    keywords: ["theme", "system", "auto"],
    label: "システム設定に合わせる",
    value: "system",
  },
];

export const ThemeCommands = ({ setIsOpen }: ThemeCommandsProps) => {
  const preference = useThemePreference();

  return (
    <CommandGroup heading="Theme">
      {themeItems.map(({ icon: Icon, keywords, label, value }) => (
        <CommandItem
          data-checked={preference === value}
          key={value}
          keywords={keywords}
          onSelect={() => {
            setThemePreference(value);
            setIsOpen(false);
          }}
          value={`theme ${value} ${label}`}
        >
          <Icon aria-hidden="true" />
          <span>{label}</span>
        </CommandItem>
      ))}
    </CommandGroup>
  );
};
