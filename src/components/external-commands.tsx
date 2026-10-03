"use client";

import {
  faBluesky,
  faFacebook,
  faGithub,
  faMastodon,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ArrowUpRightIcon } from "lucide-react";

import { CommandGroup, CommandItem } from "~/components/ui/command";

interface ExternalCommandsProps {
  setIsOpen: (open: boolean) => void;
}

export const ExternalCommands = ({ setIsOpen }: ExternalCommandsProps) => {
  const externalLinks = [
    {
      description: "@tdkn",
      icon: <FontAwesomeIcon icon={faGithub} />,
      id: "github",
      label: "GitHub",
      url: "https://github.com/tdkn",
    },
    {
      description: "@tdkn_",
      icon: <FontAwesomeIcon icon={faXTwitter} />,
      id: "x",
      label: "X",
      url: "https://twitter.com/tdkn_",
    },
    {
      description: "@tdkn.bsky.social",
      icon: <FontAwesomeIcon icon={faBluesky} />,
      id: "bluesky",
      label: "Bluesky",
      url: "https://bsky.app/profile/tdkn.bsky.social",
    },
    {
      description: "@tdkn@mastodon.social",
      icon: <FontAwesomeIcon icon={faMastodon} />,
      id: "mastodon",
      label: "Mastodon",
      url: "https://mastodon.social/@tdkn",
    },
    {
      description: "@shun.tedokon",
      icon: <FontAwesomeIcon icon={faFacebook} />,
      id: "facebook",
      label: "Facebook",
      url: "https://facebook.com/shun.tedokon",
    },
  ];

  const handleSelect = (url: string) => {
    setIsOpen(false);
    window.open(url, "_blank");
  };

  return (
    <CommandGroup heading="Links">
      {externalLinks.map((link) => (
        <CommandItem
          key={link.id}
          keywords={[link.label, link.description]}
          onSelect={() => {
            handleSelect(link.url);
          }}
          value={link.url}
        >
          <span className="inline-flex size-4 items-center justify-center text-subtle">
            {link.icon}
          </span>
          <span className="flex min-w-0 flex-1 items-baseline gap-2">
            <span>{link.label}</span>
            <span className="truncate text-[13px] text-subtle">{link.description}</span>
          </span>
          <ArrowUpRightIcon aria-hidden="true" />
        </CommandItem>
      ))}
    </CommandGroup>
  );
};
