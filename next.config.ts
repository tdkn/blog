import createMDX from "@next/mdx";
import type { NextConfig } from "next";

import { rehypePrettyCodeOptions } from "./src/lib/code-highlight";

const withMDX = createMDX({
  options: {
    rehypePlugins: [["rehype-pretty-code", rehypePrettyCodeOptions]],
    remarkPlugins: ["remark-frontmatter", ["remark-mdx-frontmatter", { name: "frontmatter" }]],
  },
});

const nextConfig: NextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  poweredByHeader: false,
  redirects() {
    return [
      {
        destination: "https://github.com/tdkn",
        permanent: false,
        source: "/github",
      },
      {
        destination: "https://twitter.com/tdkn_",
        permanent: false,
        source: "/twitter",
      },
      {
        destination: "https://bsky.app/profile/tdkn.bsky.social",
        permanent: false,
        source: "/bluesky",
      },
      {
        destination: "https://mastodon.social/@tdkn",
        permanent: false,
        source: "/mastodon",
      },
      {
        destination: "https://facebook.com/shun.tedokon",
        permanent: false,
        source: "/facebook",
      },
    ];
  },
  rewrites() {
    return [
      {
        destination: "/api/markdown/:year/:slug",
        source: "/:year(\\d{4})/:slug.md",
      },
    ];
  },
};

export default withMDX(nextConfig);
