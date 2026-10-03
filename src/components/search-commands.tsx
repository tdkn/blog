"use client";

import { FileTextIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo } from "react";

import { CommandGroup, CommandItem, CommandShortcut } from "~/components/ui/command";
import { usePostsContext } from "~/contexts/posts-context";
import { formatDate } from "~/lib/format-date";

interface SearchCommandsProps {
  setIsOpen: (open: boolean) => void;
}

export const SearchCommands = ({ setIsOpen }: SearchCommandsProps) => {
  const router = useRouter();
  const { error, loading, posts } = usePostsContext();
  const sortedPosts = useMemo(
    () => posts.toSorted((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
    [posts],
  );

  const handleSelectPost = (url: string) => {
    setIsOpen(false);
    router.push(url);
  };

  if (loading) {
    return (
      <CommandGroup heading="Posts">
        <p className="px-2.5 py-2 text-sm text-subtle">記事を読み込んでいます</p>
      </CommandGroup>
    );
  }

  if (error) {
    return (
      <CommandGroup heading="Posts">
        <p className="px-2.5 py-2 text-sm text-subtle">
          記事を読み込めませんでした。時間をおいて開き直してください。
        </p>
      </CommandGroup>
    );
  }

  if (posts.length === 0) {
    return null;
  }

  return (
    <CommandGroup heading="Posts">
      {sortedPosts.map((post) => (
        <CommandItem
          className="items-start py-2.5"
          key={post.url}
          keywords={[post.title, post.summary, post.year, post.slug]}
          onSelect={() => {
            handleSelectPost(post.url);
          }}
          value={`${post.title} ${post.summary}`}
        >
          <FileTextIcon aria-hidden="true" className="mt-0.5" />
          <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
            <span className="min-w-0 flex-1 wrap-anywhere">{post.title}</span>
            <CommandShortcut className="ml-0">{formatDate(post.date)}</CommandShortcut>
          </span>
        </CommandItem>
      ))}
    </CommandGroup>
  );
};
