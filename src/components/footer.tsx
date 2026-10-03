import { getYear } from "date-fns";
import type { ComponentPropsWithoutRef, FC } from "react";

import { ThemeToggle } from "~/components/theme-toggle";
import { cn } from "~/lib/utils";

const Footer: FC<ComponentPropsWithoutRef<"footer">> = ({ className }) => (
  <footer
    className={cn(
      "mt-16 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t py-8 text-sm leading-[1.7] text-subtle sm:mt-24",
      className,
    )}
  >
    <p>© {getYear(new Date())} Shun Tedokon</p>
    <ThemeToggle />
  </footer>
);

export { Footer };
