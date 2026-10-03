import type { Options } from "rehype-pretty-code";
import type { ThemeRegistrationRaw } from "shiki";
import githubDarkDefault from "shiki/themes/github-dark-default.mjs";
import githubLight from "shiki/themes/github-light.mjs";

// The stock GitHub comment colors fall below 4.5:1 on the `surface-muted` code background,
// so comments use the `text-subtle` tokens from DESIGN.md instead.
const COMMENT_COLORS = {
  dark: "#9593a2",
  light: "#686775",
};

const isCommentScope = (scope: unknown): boolean =>
  [scope]
    .flat()
    .some(
      (name) =>
        typeof name === "string" &&
        (name.startsWith("comment") || name.startsWith("punctuation.definition.comment")),
    );

const withCommentColor = (theme: ThemeRegistrationRaw, color: string): ThemeRegistrationRaw => ({
  ...theme,
  tokenColors: theme.tokenColors?.map((token) =>
    isCommentScope(token.scope)
      ? { ...token, settings: { ...token.settings, foreground: color } }
      : token,
  ),
});

export const rehypePrettyCodeOptions = {
  keepBackground: false,
  theme: {
    dark: withCommentColor(githubDarkDefault, COMMENT_COLORS.dark),
    light: withCommentColor(githubLight, COMMENT_COLORS.light),
  },
} satisfies Options;
