import path from "node:path";

import mdx from "@mdx-js/rollup";
import react from "@vitejs/plugin-react";
import { rehypePrettyCode } from "rehype-pretty-code";
import remarkFrontmatter from "remark-frontmatter";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import { defineConfig } from "vitest/config";

import { rehypePrettyCodeOptions } from "./src/lib/code-highlight";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    mdx({
      rehypePlugins: [[rehypePrettyCode, rehypePrettyCodeOptions]],
      remarkPlugins: [remarkFrontmatter, [remarkMdxFrontmatter, { name: "frontmatter" }]],
    }),
    react(),
  ],
  resolve: {
    alias: {
      "~": path.resolve(import.meta.dirname, "src"),
    },
  },
  test: {
    environment: "jsdom",
    server: {
      deps: {
        inline: [/@fortawesome/u],
      },
    },
  },
});
