import type { Post } from "~/types/post";

export interface PostYearGroup {
  posts: Post[];
  year: string;
}

/** Groups posts that are already sorted by date into consecutive per-year buckets. */
export const groupPostsByYear = (posts: Post[]): PostYearGroup[] => {
  const groups: PostYearGroup[] = [];

  for (const post of posts) {
    const year = String(post.date.getFullYear());
    const lastGroup = groups.at(-1);

    if (lastGroup?.year === year) {
      lastGroup.posts.push(post);
    } else {
      groups.push({ posts: [post], year });
    }
  }

  return groups;
};
