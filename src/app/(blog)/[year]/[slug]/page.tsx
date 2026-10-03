import { ArrowLeftIcon } from "lucide-react";
import type { Metadata } from "next";
import NextLink from "next/link";
import { notFound } from "next/navigation";

import { Callout } from "~/components/callout";
import { Deprecated } from "~/components/deprecated";
import { Profile } from "~/components/profile";
import { formatDate, formatTimeAgo } from "~/lib/format-date";
import { getAllPosts, getPost } from "~/lib/mdx";

import "~/styles/mdx.css";

interface PageProps {
  params: Promise<{
    slug: string;
    year: string;
  }>;
}

const BlogPostPage = async ({ params }: PageProps) => {
  const routeParams = await params;
  const entry = await getPost(routeParams.year, routeParams.slug);

  if (entry === null) {
    notFound();
  }

  const { component: Content, post } = entry;

  return (
    <article className="mx-auto w-full max-w-[680px]">
      <header className="flex flex-col border-b pb-8">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[13px] leading-normal text-subtle">
          <time dateTime={post.date.toISOString()}>{formatDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{formatTimeAgo(post.date)}</span>
          {post.deprecated && <Deprecated className="ml-1" />}
        </p>
        <h1 className="mt-3 text-[1.75rem] leading-[1.4] font-bold text-balance [font-feature-settings:'palt'] [word-break:auto-phrase] sm:text-4xl sm:leading-[1.4]">
          {post.title}
        </h1>
        {post.summary !== "" && (
          <p className="mt-4 text-[1.0625rem] leading-[1.9] tracking-[0.02em] text-pretty text-muted-foreground">
            {post.summary}
          </p>
        )}
      </header>
      <div className="article-body pt-8">
        {post.deprecated && (
          <Callout variant="warning">
            この記事は公開から時間が経っており、内容が古い可能性があります。
          </Callout>
        )}
        <Content />
      </div>
      <footer className="mt-16 flex flex-col gap-6 border-t pt-8">
        <Profile />
        <NextLink
          className="inline-flex min-h-11 w-fit items-center gap-1.5 rounded-sm text-sm font-semibold text-link underline-offset-[0.2em] hover:underline"
          href="/"
        >
          <ArrowLeftIcon aria-hidden="true" className="size-4" />
          Writing
        </NextLink>
      </footer>
    </article>
  );
};

export const generateMetadata = async (props: PageProps): Promise<Metadata> => {
  const params = await props.params;
  const { slug, year } = params;
  const entry = await getPost(year, slug);

  if (entry === null) {
    return {};
  }

  const { post } = entry;

  return {
    description: post.summary,
    openGraph: {
      description: post.summary,
      images: `/api/og/${year}/${slug}.png`,
      title: post.title,
    },
    title: post.title,
    twitter: {
      description: post.summary,
      images: `/api/og/${year}/${slug}.png`,
      title: post.title,
    },
  };
};

export const generateStaticParams = async (): Promise<{ slug: string; year: string }[]> => {
  const allPosts = await getAllPosts();

  return allPosts.map(({ slug, year }) => ({ slug, year }));
};

export default BlogPostPage;
