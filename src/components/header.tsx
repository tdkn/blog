import Link from "next/link";

import { Logo } from "~/components/logo";
import { SearchButton } from "~/components/search-button";

const Header = () => (
  <header className="flex items-center justify-between gap-4 py-8 sm:py-10">
    <Link aria-label="Home" className="inline-flex min-h-11 items-center rounded-sm" href="/">
      <Logo />
    </Link>
    <SearchButton />
  </header>
);

export { Header };
