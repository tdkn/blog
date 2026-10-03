import {
  faBluesky,
  faFacebook,
  faGithub,
  faMastodon,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import NextLink from "next/link";
import type { ComponentPropsWithoutRef } from "react";

import { cn } from "~/lib/utils";

const socialLinks = [
  {
    href: "https://github.com/tdkn",
    icon: faGithub,
    label: "GitHub",
  },
  {
    href: "https://x.com/tdkn_",
    icon: faXTwitter,
    label: "X",
  },
  {
    href: "https://bsky.app/profile/tdkn.bsky.social",
    icon: faBluesky,
    label: "Bluesky",
  },
  {
    href: "https://mastodon.social/@tdkn",
    icon: faMastodon,
    label: "Mastodon",
    rel: "me",
  },
  {
    href: "https://facebook.com/shun.tedokon",
    icon: faFacebook,
    label: "Facebook",
  },
];

const Profile = ({ className, ...otherProps }: ComponentPropsWithoutRef<"aside">) => (
  <aside className={cn("flex items-center gap-4", className)} {...otherProps}>
    <Image
      alt=""
      className="size-14 shrink-0 rounded-full object-cover ring-1 ring-border sm:size-16"
      height={64}
      src="/avatar.jpg"
      width={64}
    />
    <div className="flex min-w-0 flex-col">
      <p className="text-lg leading-[1.6] font-semibold">Shun Tedokon</p>
      <p className="text-sm leading-[1.7] text-muted-foreground">
        ソフトウェア、デザイン、ものづくりについて書いています。
      </p>
      <nav aria-label="Social links" className="-ml-3.5 flex flex-wrap text-subtle">
        {socialLinks.map((socialLink) => (
          <NextLink
            aria-label={socialLink.label}
            className="inline-flex size-11 items-center justify-center rounded-md transition-colors duration-120 ease-soft hover:text-foreground"
            href={socialLink.href}
            key={socialLink.href}
            rel={socialLink.rel}
            target="_blank"
          >
            <FontAwesomeIcon className="size-4" icon={socialLink.icon} />
          </NextLink>
        ))}
      </nav>
    </div>
  </aside>
);

export { Profile };
