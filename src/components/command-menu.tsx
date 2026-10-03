"use client";

import { useEffect, useState } from "react";

import { ActionCommands } from "~/components/action-commands";
import { ExternalCommands } from "~/components/external-commands";
import { NavigationCommands } from "~/components/navigation-commands";
import { SearchCommands } from "~/components/search-commands";
import { ThemeCommands } from "~/components/theme-commands";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandInput,
  CommandList,
} from "~/components/ui/command";

export const CommandMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.isComposing) {
        return;
      }
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((open) => !open);
        setSearch("");
      }
    };

    document.addEventListener("keydown", down);
    return () => {
      document.removeEventListener("keydown", down);
    };
  }, []);

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);

    if (!open) {
      setSearch("");
    }
  };

  return (
    <CommandDialog
      className="max-w-[calc(100%-2.5rem)] sm:max-w-[560px]"
      description="Search posts, switch the theme, and run actions."
      onOpenChange={(open, details) => {
        if (
          details.reason === "escape-key" &&
          details.event instanceof KeyboardEvent &&
          details.event.isComposing
        ) {
          details.cancel();
          return;
        }
        handleOpenChange(open);
      }}
      open={isOpen}
      title="Command Menu"
    >
      <Command label="記事・コマンドを検索" shouldFilter={true} vimBindings={true}>
        <CommandInput
          onValueChange={setSearch}
          placeholder="記事を検索、またはコマンドを入力"
          value={search}
        />
        <CommandList className="max-h-[calc(100dvh-5rem)] sm:max-h-[min(420px,calc(80dvh-4rem))]">
          <CommandEmpty>「{search}」に一致する記事はありません</CommandEmpty>
          <SearchCommands setIsOpen={handleOpenChange} />
          <ThemeCommands setIsOpen={handleOpenChange} />
          <NavigationCommands setIsOpen={handleOpenChange} />
          <ActionCommands setIsOpen={handleOpenChange} />
          <ExternalCommands setIsOpen={handleOpenChange} />
        </CommandList>
      </Command>
    </CommandDialog>
  );
};
