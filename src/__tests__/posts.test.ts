import { describe, expect, it } from "vitest";

import { groupPostsByYear } from "~/lib/posts";
import type { Post } from "~/types/post";

const createPost = (date: string, slug: string): Post => ({
  date: new Date(date),
  deprecated: false,
  published: true,
  slug,
  summary: "",
  title: slug,
  url: `/${slug}`,
  year: date.slice(0, 4),
});

describe(groupPostsByYear, () => {
  it("groups consecutive posts by year and keeps their order", () => {
    const posts = [
      createPost("2026-04-08T00:00:00", "a"),
      createPost("2025-10-05T00:00:00", "b"),
      createPost("2025-09-30T00:00:00", "c"),
      createPost("2021-01-21T00:00:00", "d"),
    ];

    expect(
      groupPostsByYear(posts).map(({ posts: grouped, year }) => [
        year,
        grouped.map(({ slug }) => slug),
      ]),
    ).toStrictEqual([
      ["2026", ["a"]],
      ["2025", ["b", "c"]],
      ["2021", ["d"]],
    ]);
  });

  it("returns no groups for no posts", () => {
    expect(groupPostsByYear([])).toStrictEqual([]);
  });
});
