import { ArrowUpRightIcon } from "lucide-react";
import NextLink from "next/link";
import type { FC } from "react";

import { Deprecated } from "~/components/deprecated";
import { Badge } from "~/components/ui/badge";
import { formatDate } from "~/lib/format-date";
import { groupPostsByYear } from "~/lib/posts";
import { cn } from "~/lib/utils";
import type { Post } from "~/types/post";

interface PostRowProps {
  post: Post;
  year?: string;
}

const PostRow: FC<PostRowProps> = ({ post, year }) => {
  const isExternal = post.source === "zenn";

  return (
    <NextLink
      className="group flex flex-col gap-0.5 rounded-sm py-3 text-foreground outline-offset-4 sm:grid sm:grid-cols-[96px_56px_minmax(0,1fr)_auto] sm:items-baseline sm:gap-x-3 sm:gap-y-0"
      href={post.url}
      {...(isExternal ? { rel: "noopener noreferrer", target: "_blank" } : {})}
    >
      <span
        aria-hidden="true"
        className="hidden font-mono text-[13px] font-semibold text-subtle sm:block"
      >
        {year}
      </span>
      <span className="flex items-center justify-between gap-3 sm:contents">
        <time
          className="font-mono text-[13px] leading-normal text-subtle sm:col-start-2 sm:row-start-1"
          dateTime={post.date.toISOString()}
        >
          <span className="sr-only">{formatDate(post.date, "yyyy.")}</span>
          {formatDate(post.date, "MM.dd")}
        </time>
        {isExternal ? (
          <Badge className="sm:col-start-4 sm:row-start-1" variant="secondary">
            Zenn
            <ArrowUpRightIcon aria-hidden="true" />
            <span className="sr-only">（新しいタブで開きます）</span>
          </Badge>
        ) : (
          post.deprecated && <Deprecated className="sm:col-start-4 sm:row-start-1" />
        )}
      </span>
      <span className="min-w-0 text-lg leading-[1.6] font-semibold wrap-anywhere [font-feature-settings:'palt'] sm:col-start-3 sm:row-start-1">
        <span className="marker">{post.title}</span>
      </span>
    </NextLink>
  );
};

interface PostIndexProps {
  posts: Post[];
}

const PostIndex: FC<PostIndexProps> = ({ posts }) => (
  <div>
    {groupPostsByYear(posts).map((group, groupIndex) => (
      <section
        aria-labelledby={`posts-${group.year}`}
        className={cn("py-2", groupIndex > 0 && "border-t")}
        key={group.year}
      >
        <h2
          className="pt-3 font-mono text-[13px] font-semibold text-subtle sm:sr-only"
          id={`posts-${group.year}`}
        >
          {group.year}
        </h2>
        <ul>
          {group.posts.map((post, postIndex) => (
            <li key={`${post.source ?? "local"}-${post.url}`}>
              <PostRow post={post} year={postIndex === 0 ? group.year : undefined} />
            </li>
          ))}
        </ul>
      </section>
    ))}
  </div>
);

export { PostIndex };
