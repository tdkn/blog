import { compareDesc } from "date-fns";

import { PostIndex } from "~/components/post-index";
import { Profile } from "~/components/profile";
import { getAllPosts } from "~/lib/mdx";
import { getZennArticles } from "~/lib/zenn";

const HomePage = async () => {
  const [localPosts, zennData] = await Promise.all([getAllPosts(), getZennArticles()]);

  const sortedPosts = [...localPosts, ...zennData.posts].toSorted((a, b) =>
    compareDesc(new Date(a.date), new Date(b.date)),
  );

  return (
    <>
      <Profile />
      <section aria-labelledby="writing-heading" className="pt-12 sm:pt-16">
        <div className="flex items-baseline justify-between gap-4 border-b pb-3">
          <h1 className="text-2xl leading-normal font-bold" id="writing-heading">
            Writing
          </h1>
          <p className="font-mono text-[13px] text-subtle">{sortedPosts.length} posts</p>
        </div>
        <PostIndex posts={sortedPosts} />
      </section>
    </>
  );
};

export default HomePage;
