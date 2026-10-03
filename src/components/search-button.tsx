"use client";

import { SearchIcon } from "lucide-react";

import { Button } from "~/components/ui/button";

const openCommandMenu = () => {
  const event = new KeyboardEvent("keydown", {
    bubbles: true,
    key: "k",
    metaKey: true,
  });
  document.dispatchEvent(event);
};

const SearchButton = () => (
  <>
    <Button
      className="hidden h-9 gap-2 pr-1 pl-3 text-muted-foreground sm:inline-flex pointer-coarse:h-11"
      onClick={openCommandMenu}
      type="button"
      variant="outline"
    >
      <SearchIcon aria-hidden="true" />
      <span>Search</span>
      <kbd className="inline-flex h-7 items-center rounded-sm bg-muted px-1.5 font-mono text-[13px] font-normal text-muted-foreground">
        ⌘K
      </kbd>
    </Button>
    <Button
      aria-label="Search"
      className="sm:hidden"
      onClick={openCommandMenu}
      size="icon-lg"
      type="button"
      variant="ghost"
    >
      <SearchIcon aria-hidden="true" className="size-5" />
    </Button>
  </>
);

export { SearchButton };
