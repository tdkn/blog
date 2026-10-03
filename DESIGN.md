---
version: alpha
name: tdkn.dev
description: An engineer's notebook on cool white paper. Iris ink for everything you can act on, a saffron highlighter for the few things worth marking, and a single Japanese reading column. Ships in light and dark themes.

colors:
  # Brand: shared by both themes
  primary: "#6546C7"
  on-primary: "#FFFFFF"
  secondary: "#F4D35E"
  on-secondary: "#1E1B2E"

  # Light theme (default)
  background: "#FAF9FC"
  surface: "#FFFFFF"
  surface-muted: "#F1F0F6"
  surface-muted-strong: "#E6E5EE"
  border: "#DFDEE7"
  border-strong: "#8C8A98"
  text: "#1E1B2E"
  text-muted: "#4F4D5F"
  text-subtle: "#686775"
  link: "#6546C7"
  primary-hover: "#5531B2"
  primary-soft: "#EDECFF"
  highlight: "#F6E3A5"
  success: "#007840"
  success-soft: "#DFF8E6"
  warning: "#964E00"
  warning-soft: "#FFECD9"
  error: "#B02A2D"
  error-soft: "#FFE8E4"
  scrim: "#1E1B2E59"

  # Dark theme
  background-dark: "#12111C"
  surface-dark: "#1B1A26"
  surface-muted-dark: "#201E2C"
  surface-muted-strong-dark: "#2A2838"
  border-dark: "#312F3E"
  border-strong-dark: "#6B697C"
  text-dark: "#E6E5EE"
  text-muted-dark: "#B7B5C4"
  text-subtle-dark: "#9593A2"
  link-dark: "#AEA4F9"
  primary-hover-dark: "#7559DA"
  primary-soft-dark: "#2D2651"
  highlight-dark: "#50483F"
  success-dark: "#72D699"
  success-soft-dark: "#12301E"
  warning-dark: "#F9AA60"
  warning-soft-dark: "#3A230C"
  error-dark: "#FF9B93"
  error-soft-dark: "#3E1E1C"
  scrim-dark: "#05040A99"

typography:
  display:
    fontFamily: Atkinson Hyperlegible Next, Hiragino Sans, Noto Sans JP, BIZ UDPGothic, Meiryo, sans-serif
    fontSize: 2.25rem
    fontWeight: 700
    lineHeight: 1.4
    fontFeature: '"palt"'
  headline-lg:
    fontFamily: Atkinson Hyperlegible Next, Hiragino Sans, Noto Sans JP, BIZ UDPGothic, Meiryo, sans-serif
    fontSize: 1.5rem
    fontWeight: 700
    lineHeight: 1.5
    fontFeature: '"palt"'
  headline-md:
    fontFamily: Atkinson Hyperlegible Next, Hiragino Sans, Noto Sans JP, BIZ UDPGothic, Meiryo, sans-serif
    fontSize: 1.25rem
    fontWeight: 700
    lineHeight: 1.6
    fontFeature: '"palt"'
  title-md:
    fontFamily: Atkinson Hyperlegible Next, Hiragino Sans, Noto Sans JP, BIZ UDPGothic, Meiryo, sans-serif
    fontSize: 1.125rem
    fontWeight: 600
    lineHeight: 1.6
    fontFeature: '"palt"'
  body-lg:
    fontFamily: Atkinson Hyperlegible Next, Hiragino Sans, Noto Sans JP, BIZ UDPGothic, Meiryo, sans-serif
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.9
    letterSpacing: 0.02em
  body-md:
    fontFamily: Atkinson Hyperlegible Next, Hiragino Sans, Noto Sans JP, BIZ UDPGothic, Meiryo, sans-serif
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: 0.01em
  body-sm:
    fontFamily: Atkinson Hyperlegible Next, Hiragino Sans, Noto Sans JP, BIZ UDPGothic, Meiryo, sans-serif
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.7
  label-md:
    fontFamily: Atkinson Hyperlegible Next, Hiragino Sans, Noto Sans JP, BIZ UDPGothic, Meiryo, sans-serif
    fontSize: 0.875rem
    fontWeight: 600
    lineHeight: 1.4
  label-sm:
    fontFamily: Atkinson Hyperlegible Next, Hiragino Sans, Noto Sans JP, BIZ UDPGothic, Meiryo, sans-serif
    fontSize: 0.75rem
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.02em
  meta:
    fontFamily: Atkinson Hyperlegible Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, BIZ UDGothic, monospace
    fontSize: 0.8125rem
    fontWeight: 400
    lineHeight: 1.5
  meta-strong:
    fontFamily: Atkinson Hyperlegible Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, BIZ UDGothic, monospace
    fontSize: 0.8125rem
    fontWeight: 600
    lineHeight: 1.5
  code:
    fontFamily: Atkinson Hyperlegible Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, BIZ UDGothic, monospace
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.75
  code-inline:
    fontFamily: Atkinson Hyperlegible Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, BIZ UDGothic, monospace
    fontSize: 0.875em
    fontWeight: 400

rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 12px
  full: 9999px

spacing:
  2xs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  4xl: 96px
  gutter-mobile: 20px
  gutter-desktop: 32px
  reading-width: 680px
  shell-width: 960px
  year-column: 96px
  touch-target: 44px

components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body-md}"
  page-dark:
    backgroundColor: "{colors.background-dark}"
    textColor: "{colors.text-dark}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  divider-dark:
    backgroundColor: "{colors.border-dark}"
    height: 1px

  # Article
  article-title:
    textColor: "{colors.text}"
    typography: "{typography.display}"
  article-summary:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text-muted}"
    typography: "{typography.body-lg}"
  article-summary-dark:
    backgroundColor: "{colors.background-dark}"
    textColor: "{colors.text-muted-dark}"
  prose:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text}"
    typography: "{typography.body-lg}"
    width: "{spacing.reading-width}"
  prose-dark:
    backgroundColor: "{colors.background-dark}"
    textColor: "{colors.text-dark}"
  prose-h2:
    textColor: "{colors.text}"
    typography: "{typography.headline-lg}"
  prose-h3:
    textColor: "{colors.text}"
    typography: "{typography.headline-md}"
  link-inline:
    backgroundColor: "{colors.background}"
    textColor: "{colors.link}"
  link-inline-dark:
    backgroundColor: "{colors.background-dark}"
    textColor: "{colors.link-dark}"
  meta-date:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text-subtle}"
    typography: "{typography.meta}"
  meta-date-dark:
    backgroundColor: "{colors.background-dark}"
    textColor: "{colors.text-subtle-dark}"

  # Marker (signature)
  marker-band:
    backgroundColor: "{colors.highlight}"
    textColor: "{colors.text}"
  marker-bar-dark:
    backgroundColor: "{colors.secondary}"
    height: 0.125em
  mark:
    backgroundColor: "{colors.highlight}"
    textColor: "{colors.text}"
  mark-dark:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
  selection:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"

  # Home index
  post-row-title:
    textColor: "{colors.text}"
    typography: "{typography.title-md}"
  post-row-year:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text-subtle}"
    typography: "{typography.meta-strong}"
    width: "{spacing.year-column}"
  post-row-year-dark:
    backgroundColor: "{colors.background-dark}"
    textColor: "{colors.text-subtle-dark}"
  chip:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.text-muted}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.sm}"
    height: 20px
    padding: 0px 6px
  chip-dark:
    backgroundColor: "{colors.surface-muted-dark}"
    textColor: "{colors.text-muted-dark}"
  chip-deprecated:
    backgroundColor: "{colors.warning-soft}"
    textColor: "{colors.warning}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.sm}"
    height: 20px
    padding: 0px 6px
  chip-deprecated-dark:
    backgroundColor: "{colors.warning-soft-dark}"
    textColor: "{colors.warning-dark}"
  avatar:
    rounded: "{rounded.full}"
    size: 64px

  # Code
  code-inline:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.text}"
    typography: "{typography.code-inline}"
    rounded: "{rounded.sm}"
    padding: 0.125em 0.375em
  code-inline-dark:
    backgroundColor: "{colors.surface-muted-dark}"
    textColor: "{colors.text-dark}"
  code-block:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.text}"
    typography: "{typography.code}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  code-block-dark:
    backgroundColor: "{colors.surface-muted-dark}"
    textColor: "{colors.text-dark}"
  code-block-header:
    backgroundColor: "{colors.surface-muted-strong}"
    textColor: "{colors.text-muted}"
    typography: "{typography.meta}"
    height: 40px
  code-block-header-dark:
    backgroundColor: "{colors.surface-muted-strong-dark}"
    textColor: "{colors.text-muted-dark}"
  code-line-highlight:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.text}"
  code-line-highlight-dark:
    backgroundColor: "{colors.primary-soft-dark}"
    textColor: "{colors.text-dark}"
  code-chars-highlight:
    backgroundColor: "{colors.highlight}"
    textColor: "{colors.text}"
  code-chars-highlight-dark:
    backgroundColor: "{colors.highlight-dark}"
    textColor: "{colors.text-dark}"
  kbd:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.text-muted}"
    typography: "{typography.meta}"
    rounded: "{rounded.sm}"
    padding: 0px 4px
  kbd-dark:
    backgroundColor: "{colors.surface-muted-dark}"
    textColor: "{colors.text-muted-dark}"

  # Callouts: textColor is the label and icon color; body text stays {colors.text}
  callout-note:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.link}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  callout-note-dark:
    backgroundColor: "{colors.primary-soft-dark}"
    textColor: "{colors.link-dark}"
  callout-tip:
    backgroundColor: "{colors.success-soft}"
    textColor: "{colors.success}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  callout-tip-dark:
    backgroundColor: "{colors.success-soft-dark}"
    textColor: "{colors.success-dark}"
  callout-warning:
    backgroundColor: "{colors.warning-soft}"
    textColor: "{colors.warning}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  callout-warning-dark:
    backgroundColor: "{colors.warning-soft-dark}"
    textColor: "{colors.warning-dark}"
  callout-caution:
    backgroundColor: "{colors.error-soft}"
    textColor: "{colors.error}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  callout-caution-dark:
    backgroundColor: "{colors.error-soft-dark}"
    textColor: "{colors.error-dark}"

  # Controls
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    height: 40px
    padding: 0px 16px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  button-primary-hover-dark:
    backgroundColor: "{colors.primary-hover-dark}"
    textColor: "{colors.on-primary}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    height: 40px
    padding: 0px 16px
  button-secondary-dark:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.text-dark}"
  button-ghost-hover:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.text}"
  button-ghost-hover-dark:
    backgroundColor: "{colors.surface-muted-dark}"
    textColor: "{colors.text-dark}"
  search-trigger:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-muted}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    height: 36px
    padding: 0px 4px 0px 12px
  search-trigger-dark:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.text-muted-dark}"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    height: 40px
    padding: 0px 12px
  input-dark:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.text-dark}"
  input-placeholder:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-subtle}"
  input-placeholder-dark:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.text-subtle-dark}"
  field-error:
    backgroundColor: "{colors.background}"
    textColor: "{colors.error}"
    typography: "{typography.body-sm}"
  field-error-dark:
    backgroundColor: "{colors.background-dark}"
    textColor: "{colors.error-dark}"
  checkbox-checked:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    size: 18px

  # Overlays
  command-menu:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    width: 560px
  command-menu-dark:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.text-dark}"
  command-menu-scrim:
    backgroundColor: "{colors.scrim}"
  command-menu-scrim-dark:
    backgroundColor: "{colors.scrim-dark}"
  command-item-selected:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    height: 40px
  command-item-selected-dark:
    backgroundColor: "{colors.primary-soft-dark}"
    textColor: "{colors.text-dark}"
  tooltip:
    backgroundColor: "{colors.text}"
    textColor: "{colors.background}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 4px 8px
  tooltip-dark:
    backgroundColor: "{colors.text-dark}"
    textColor: "{colors.background-dark}"

  # Chrome
  footer:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text-subtle}"
    typography: "{typography.body-sm}"
  footer-dark:
    backgroundColor: "{colors.background-dark}"
    textColor: "{colors.text-subtle-dark}"
---

## Overview

tdkn.dev is the public notebook of a software engineer in Japan: notes on
SwiftUI, the web platform, and agent tooling, written in Japanese for developers.
Most readers arrive from a search result with one specific problem, read one
article, copy one snippet, and leave. The home page is an index for the few who
come back, and a short introduction for people checking who wrote it.

Design it like a well-kept engineering notebook. The page is cool white paper.
**Iris** is the fountain-pen ink: everything you can act on is written in it.
**Saffron** is the highlighter: it marks the few things worth remembering and
nothing else. The writing carries the page. Both inks are rare, so every use
means something.

The site is not a portfolio (no hero image, no project grid, no cover art on
articles), not a magazine (no multi-column layouts, display serifs, or drop
caps), and not a product landing page (no gradients, glows, glass, or large
accent fills).

**Key characteristics**

- One reading column of about 40 Japanese characters. Japanese is set in the
  system gothic; Latin text and code are set in Atkinson Hyperlegible.
- Neutrals in both themes carry a faint iris tint, so iris belongs to the page
  and saffron reads as the one warm thing on it.
- Iris is reserved for interaction (links, focus, the single primary action,
  selected states) and for the author's own annotations (note callouts,
  highlighted code lines).
- Saffron is reserved for marking: the marker stroke, text selection, and
  highlighted code.
- The logo is fixed and stays exactly as it is today. The redesign works around
  it.
- Surfaces are flat. Only overlays such as the search menu have depth.
- Dates and years are set in monospace because the index is a chronology.

### Signature: the marker stroke (マーカー線)

Japanese readers know the yellow highlighter band from study notes and blogs.
Here it is the site's one memorable gesture. Hovering an article title draws a
saffron band across the lower 40% of the text, left to right. The same saffron
marks `<mark>`, text selection, and highlighted characters in code. Keep it to
these moments. A page full of markers marks nothing.

### Scope and status

This file records the redesign's tokens and component behavior, mirrored in
`src/styles/globals.css` and the components. Iris `#6546C7` and Saffron
`#F4D35E` are fixed, and so are the logo, favicon, and app icons (see Components
and Iconography). Other values may be
tuned during implementation by editing this file first, as long as every pair
in the contrast table still passes.

The standalone tools under `src/app/(tools)` use the same tokens, type, and
controls. They may use the full shell width, but they get no separate palette.

## Colors

The palette is two inks on cool paper. Every neutral sits on OKLCH hue ≈ 290,
the hue of iris, with very low chroma: the paper is a faint violet white, and
the text is an iris-black ink, never pure black. Saffron (hue ≈ 94) is the only
warm color on the page, which is why it can stay small and still be seen.

### Token convention

- Brand tokens (`primary`, `on-primary`, `secondary`, `on-secondary`) are shared
  by both themes.
- A token without a suffix is the light-theme value. The same name with `-dark`
  is its dark-theme counterpart: `background` → `background-dark`. Components
  follow the same rule (`code-block` → `code-block-dark`). A dark component
  inherits every property it does not override from its light component.
- The DESIGN.md format has no theme construct yet
  ([google-labs-code/design.md#13](https://github.com/google-labs-code/design.md/issues/13)).
  The suffix keeps every value lintable and exportable now.

### Brand

- **Iris** `{colors.primary}` (#6546C7): The ink. It fills the single primary
  action and the checked state of controls, and it is the link color in the
  light theme. White text on iris has a contrast ratio of 6.5:1 in both themes.
- **Saffron** `{colors.secondary}` (#F4D35E): The highlighter. It appears behind
  text or as a mark, never as text and never as a large fill. Anything set on
  saffron uses `{colors.on-secondary}`, the iris-black ink, in both themes.

### Neutrals

| Role                   | Light   | Dark    | Use                                                                             |
| ---------------------- | ------- | ------- | ------------------------------------------------------------------------------- |
| `background`           | #FAF9FC | #12111C | Page canvas                                                                     |
| `surface`              | #FFFFFF | #1B1A26 | Menus, inputs, secondary buttons                                                |
| `surface-muted`        | #F1F0F6 | #201E2C | Code, chips, `kbd`, hover fills                                                 |
| `surface-muted-strong` | #E6E5EE | #2A2838 | Code block header band                                                          |
| `border`               | #DFDEE7 | #312F3E | Dividers and container outlines (decorative)                                    |
| `border-strong`        | #8C8A98 | #6B697C | Outlines that identify a control: inputs, checkboxes, secondary buttons (≥ 3:1) |
| `text`                 | #1E1B2E | #E6E5EE | Body text and headings                                                          |
| `text-muted`           | #4F4D5F | #B7B5C4 | Summaries, profile text, secondary prose                                        |
| `text-subtle`          | #686775 | #9593A2 | Dates, captions, placeholders, footer                                           |

The dark theme is the same paper at night, not an inversion. The background
is a deep iris-black, and text is a soft lavender-white that avoids halation on
OLED screens. Do not use `#000000` or `#FFFFFF` for dark surfaces or text.

### Iris roles

| Role            | Light   | Dark    | Use                                                  |
| --------------- | ------- | ------- | ---------------------------------------------------- |
| `link`          | #6546C7 | #AEA4F9 | Link text, focus rings, highlighted-line bar         |
| `primary-hover` | #5531B2 | #7559DA | Hover and pressed fill of the primary button         |
| `primary-soft`  | #EDECFF | #2D2651 | Selected rows, highlighted code lines, note callouts |

Light-theme iris text is too dark for dark surfaces (2.9:1), so the dark theme
uses the lighter `link-dark` for text. Fills keep brand iris in both themes.

### Saffron roles

| Role             | Light   | Dark    | Use                                                              |
| ---------------- | ------- | ------- | ---------------------------------------------------------------- |
| `highlight`      | #F6E3A5 | —       | The marker tint behind dark text (light theme only)              |
| `secondary`      | #F4D35E | #F4D35E | Full saffron: selection, `<mark>` in dark theme, dark marker bar |
| `highlight-dark` | —       | #50483F | Highlighted characters inside dark code blocks only              |

A highlighter cannot darken, so saffron changes form between themes instead of
changing color:

| Moment                      | Light theme                                                         | Dark theme                                                                |
| --------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Title hover                 | `highlight` band under the lower 40% of the text; text stays `text` | A `secondary` bar, 0.125em thick, at the baseline; text stays `text-dark` |
| `<mark>`                    | `highlight` background, `text`                                      | `secondary` background, `on-secondary`                                    |
| Text selection              | `secondary` background, `on-secondary`                              | Same                                                                      |
| Highlighted code characters | `highlight` background                                              | `highlight-dark` background                                               |

### Status

| Role      | Light fg / soft   | Dark fg / soft    | Use                                          |
| --------- | ----------------- | ----------------- | -------------------------------------------- |
| `success` | #007840 / #DFF8E6 | #72D699 / #12301E | Tip callouts, success confirmations in tools |
| `warning` | #964E00 / #FFECD9 | #F9AA60 / #3A230C | Warning callouts, Deprecated label           |
| `error`   | #B02A2D / #FFE8E4 | #FF9B93 / #3E1E1C | Caution callouts, validation errors          |

- There is no separate info blue. Informational notes use iris
  (`primary-soft` with `link`), so the page never gains a third hue for
  ordinary notes.
- Warning is amber-orange (hue ≈ 62), well away from saffron (hue ≈ 94). It
  always appears with an icon and a text label, so it is never confused with a
  marker.
- The foreground color of each status meets 4.5:1 on both its soft background
  and the page background, so it works for labels, icons, and inline messages.

### Usage budget

- In any viewport, iris and saffron together cover no more than about 5% of
  the area. If a design needs more color than that, it needs less decoration.
- Use at most one iris-filled button per view. Everything else is a secondary
  or ghost button.
- Accents are never used for large background fills.
- Third-party brand colors such as Zenn blue or social network colors do not
  appear in the UI. Source labels and social icons are neutral and monochrome.

### Verified contrast pairs

WCAG 2.x ratios for opaque pairs. `npx @google/design.md lint DESIGN.md`
re-checks every component pair automatically.

| Pair                                                  | Light | Dark  | Requirement   |
| ----------------------------------------------------- | ----- | ----- | ------------- |
| `text` on `background`                                | 16.0  | 15.0  | AAA body text |
| `text-muted` on `background`                          | 7.8   | 9.3   | AAA           |
| `text-subtle` on `background`                         | 5.3   | 6.2   | AA            |
| `text-subtle` on `surface-muted`                      | 4.9   | 5.4   | AA            |
| `link` on `background`                                | 6.2   | 8.4   | AA            |
| `link` on `primary-soft`                              | 5.5   | 6.3   | AA            |
| `on-primary` on `primary`                             | 6.5   | 6.5   | AA            |
| `on-primary` on `primary-hover`                       | 8.5   | 5.0   | AA            |
| `text` on `highlight` / `on-secondary` on `secondary` | 13.1  | 11.4  | AAA           |
| `border-strong` on `background`                       | 3.2   | 3.5   | 3:1 non-text  |
| Status fg on its soft background                      | ≥ 5.0 | ≥ 7.4 | AA            |

## Typography

Two families cover everything.

- **Sans**: Atkinson Hyperlegible Next for Latin text, followed by the system
  Japanese gothic for kana and kanji: Hiragino Sans on Apple platforms, Noto
  Sans JP on Android and Linux, and BIZ UDPGothic or Meiryo on Windows.
- **Mono**: Atkinson Hyperlegible Mono for code, dates, and key labels, falling
  back to the platform monospace and then to a Japanese gothic for comments.

Technical writing constantly mixes Japanese with identifiers where `Il1` and
`O0` must stay distinct. Atkinson was drawn for exactly that kind of
distinction, and its Sans and Mono share proportions, so inline code sits
naturally inside a sentence. Japanese stays on system fonts: no multi-megabyte
glyph download, native rendering on every OS, and no layout shift. Load both
Atkinson families through `next/font/google` as variable fonts with the `latin`
and `latin-ext` subsets.

### Scale

| Token         | Size               | Weight | Line height | Use                                            |
| ------------- | ------------------ | ------ | ----------- | ---------------------------------------------- |
| `display`     | 36px (28px mobile) | 700    | 1.4         | Article title                                  |
| `headline-lg` | 24px (22px mobile) | 700    | 1.5         | Article `h2`, home section heading             |
| `headline-md` | 20px               | 700    | 1.6         | Article `h3`                                   |
| `title-md`    | 18px               | 600    | 1.6         | Post titles in the index, author name          |
| `body-lg`     | 17px               | 400    | 1.9         | Article body and summary                       |
| `body-md`     | 16px               | 400    | 1.75        | UI text, callout body, command menu            |
| `body-sm`     | 14px               | 400    | 1.7         | Captions, profile text, footer, field messages |
| `label-md`    | 14px               | 600    | 1.4         | Buttons and controls                           |
| `label-sm`    | 12px               | 600    | 1.3         | Chips                                          |
| `meta`        | 13px mono          | 400    | 1.5         | Dates and `kbd`                                |
| `meta-strong` | 13px mono          | 600    | 1.5         | Year labels in the index                       |
| `code`        | 14px mono          | 400    | 1.75        | Code blocks                                    |
| `code-inline` | 0.875em mono       | 400    | inherit     | Inline code                                    |

`h4` and deeper use `title-md`. Articles rarely need them. If one does, the
outline is too deep.

### Japanese text rules

- Body text keeps full-width rhythm: no `palt`, `letter-spacing: 0.02em`,
  `line-height: 1.9`, `line-break: strict`, and `text-wrap: pretty`.
- Headings and titles use `font-feature-settings: "palt"` for proportional
  punctuation, `text-wrap: balance`, and `word-break: auto-phrase` so titles
  break between phrases where the browser supports it.
- Never set Japanese in italics. Browsers synthesize an oblique, and it looks
  broken. Use `<strong>` (700) for emphasis, or `<mark>` for something the
  reader should find again.
- Authors type a half-width space between Japanese and Latin words
  (`iOS 26 の Liquid Glass`). Do not add automatic spacing on top of it.
- Use only weights 400, 600, and 700. Thin Japanese weights break up on
  low-density Windows screens.
- Dates use the mono face: `2025.10.05` on the article page and `10.05` inside
  a year group on the index.

## Layout

The page has one column for reading and one wider shell for chrome. Width is
set for the Japanese line: at 17px, the 680px `reading-width` holds about 40
full-width characters, the comfortable range for long-form Japanese.

### Spacing

The scale is based on 4px: `2xs` 4 · `xs` 8 · `sm` 12 · `md` 16 · `lg` 24 ·
`xl` 32 · `2xl` 48 · `3xl` 64 · `4xl` 96.

- Paragraph spacing is 1em of the body size, so gaps scale with the text.
- Space above an article `h2` is `2xl`, and below it is `sm`. A heading always
  sits closer to the text it introduces than to the text before it.
  A heading at the start of the body has no extra top margin.
- Space between major page regions (header, intro, index, footer) is `3xl` on
  desktop and `2xl` on mobile.
- Horizontal page gutters are `gutter-mobile` (20px) and `gutter-desktop` (32px).

### Home page

```
┌ shell 960 ───────────────────────────────────────────────┐
│ ◉ TDKN.DEV                                [⌕ Search  ⌘K] │
│                                                          │
│ (●) Shun Tedokon                                         │
│     ソフトウェア、デザイン、ものづくりについて書いています。      │
│     GitHub  X  Bluesky  Mastodon                         │
│                                                          │
│ Writing                                                  │
│ ──────────────────────────────────────────────────────── │
│ 2026    04.12  個人用 Agent Skills をプロジェクトに置く      │
│         02.03  Next.js 16 で …                 [Zenn ↗]  │
│ 2025    10.05  iOS 26 の Liquid Glass 効果を…              │
│         08.21  SwiftUI の safeAreaInset …                 │
│ ──────────────────────────────────────────────────────── │
│ © 2026 Shun Tedokon               System · Light · Dark  │
└──────────────────────────────────────────────────────────┘
```

- The index is a single chronological list, newest first, grouped by year.
  Local posts and Zenn posts share one list. It is not a card grid. Titles are
  the content, and a grid of equal boxes hides that.
- On desktop the year sits in a `year-column` margin and aligns with the first
  row of its group. On mobile it becomes a small heading above the group, and
  the date moves above the title.
- The intro is short: avatar, name, one sentence, and social links. It is not a
  hero.

### Article page

```
┌ shell 960 ───────────────────────────────────────────────┐
│ ◉ TDKN.DEV                                [⌕ Search  ⌘K] │
│           ┌ reading 680 ─────────────────────┐           │
│           │ 2025.10.05 · 1年前   [Deprecated] │           │
│           │ iOS 26 の Liquid Glass 効果を      │           │
│           │ ランタイムで動的に切り替える         │           │
│           │ summary in text-muted             │           │
│           │ ──────────────────────────────── │           │
│           │ body …                            │           │
│           │ ┌ code block ──────────────────┐ │           │
│           │ └──────────────────────────────┘ │           │
│           │ ──────────────────────────────── │           │
│           │ (●) author                        │           │
│           │ ← Writing                         │           │
│           └──────────────────────────────────┘           │
└──────────────────────────────────────────────────────────┘
```

- Everything in the article, including code blocks, images, and tables, stays
  inside `reading-width`. Wide content scrolls horizontally inside its own
  container. The page itself never scrolls sideways.
- There is no table of contents and no previous/next navigation. Articles are
  focused how-tos. Revisit this when an article has more than six `h2`s.

### Responsive behavior

| Breakpoint | Width      | Changes                                                                                              |
| ---------- | ---------- | ---------------------------------------------------------------------------------------------------- |
| Mobile     | < 640px    | 20px gutters; year labels stack above groups; search becomes an icon button; `display` drops to 28px |
| Tablet     | 640–1023px | Year margin column appears; 32px gutters                                                             |
| Desktop    | ≥ 1024px   | 960px shell, centered                                                                                |

- Search is always reachable. On mobile, the header shows a search icon button
  with a 44px hit area.
- Interactive targets are at least `touch-target` (44px) on touch devices. Small
  visible icons, such as 16px social icons, get padding up to that size.
- A keyboard-visible skip link moves focus to the blog's main content. The
  site header and footer sit outside that main landmark.

## Elevation & Depth

Hierarchy comes from tone and lines, not shadows. There are three levels.

| Level       | Light                                     | Dark                                          | Used by                                   |
| ----------- | ----------------------------------------- | --------------------------------------------- | ----------------------------------------- |
| 0 · Page    | `background`                              | `background-dark`                             | Everything by default                     |
| 1 · Inset   | `surface-muted`, no border                | `surface-muted-dark`, no border               | Code blocks, inline code, chips, callouts |
| 2 · Overlay | `surface` + 1px `border` + overlay shadow | `surface-dark` + 1px `border-dark`, no shadow | Command menu, tooltips, popovers          |

The overlay shadow is `0 16px 40px -12px #1E1B2E33, 0 2px 8px #1E1B2E14`, an
iris-black shadow rather than a gray one.

- Shadows exist only on overlays in the light theme. In the dark theme,
  overlays separate with a lighter surface, a border, and the scrim.
- Overlays dim the page with `scrim` / `scrim-dark`.
- Never stack inset on inset, for example a chip inside a code block.

## Shapes

Small things are labels and large things are sheets. The radius follows size.

| Token  | Value  | Use                                                      |
| ------ | ------ | -------------------------------------------------------- |
| `none` | 0px    | The marker band and bar, dividers                        |
| `sm`   | 4px    | Inline code, `kbd`, chips, checkboxes                    |
| `md`   | 8px    | Buttons, inputs, search trigger, command items, tooltips |
| `lg`   | 12px   | Code blocks, callouts, images, command menu              |
| `full` | 9999px | Avatar only                                              |

- The marker has square ends, like a real highlighter stroke. Do not round it.
- Article images use `lg` corners and a 1px `border`, so white screenshots do
  not dissolve into the light page.
- Do not use pill-shaped buttons or chips. Full rounding is reserved for the
  avatar.

### Nested corners

When a rounded element sits inside another, the outer radius equals the inner
radius plus the padding between them, so the two curves stay concentric. A
4px inset keeps both radii on the scale:

| Outer     | Inset | Inner    | Where                                                          |
| --------- | ----- | -------- | -------------------------------------------------------------- |
| `lg` 12px | 4px   | `md` 8px | Command menu and its rows, code block band and its copy button |
| `md` 8px  | 4px   | `sm` 4px | Theme control and its segments, search trigger and its `kbd`   |

- Do not nest the same radius inside itself with padding between. An 8px
  button inside an 8px container with a 4px gap looks pinched at the corners.
- When the inset must change, change the inner radius with it instead of
  reaching for an off-scale value. If the result falls below 2px, use `none`.
- Focus outlines need no adjustment: browsers grow the outline radius by its
  offset.

## Components

Component names refer to the `components` tokens. Each dark variant overrides
only its colors.

### Header and identity

- **Logo**: fixed. Use `src/components/logo.tsx` exactly as it is: the ring
  mark with its yellow-to-coral gradient (#F7C953 → #F77A53), the `TDKN.DEV`
  wordmark, and the 32px height. Do not recolor, redraw, crop, or resize it, and
  do not swap the gradient for palette colors. The wordmark already uses
  `fill-foreground`, so it follows `text` / `text-dark` through the CSS
  variable mapping without any change to the component.
- The two gradient colors belong to the logo only. Do not reuse them in the UI;
  saffron and iris are the UI accents.
- **`search-trigger`**: a `surface` button with a 1px `border-strong` outline,
  the label "Search" in `text-muted`, and a 28px `kbd` showing `⌘K`, inset 4px
  from the right edge so its `sm` corners nest in the button's `md` corners. On
  mobile it is a 44px ghost icon button.
- The header contains only the logo and search. The theme control is in the
  footer and in the command menu.

### Home index

- **Intro**: a 64px `avatar` with a 1px `border` ring, the name in `title-md`, a
  one-sentence Japanese description in `body-sm` and `text-muted`, and social
  icons. Each social icon is 16px, monochrome `text-subtle`, turns `text` on hover, and has
  a 44px hit area.
- **Section heading**: "Writing" in `headline-lg`, with the post count in `meta`
  and `text-subtle` on the right, followed by a `divider`.
- **Post row**: the date in `meta-date`, the title in `post-row-title`, and an
  optional chip at the end. The whole row is one link. On hover or focus, the
  title gets the marker stroke (`marker-band` in light, `marker-bar-dark` in
  dark), and nothing else in the row moves or changes color.
- **Year label**: `post-row-year`, in the margin column on desktop.
- **Zenn posts**: a `chip` that reads `Zenn ↗` and opens in a new tab with
  `rel="noopener noreferrer"`. Zenn emoji are not shown in the index, so every
  title starts on the same edge.
- **Deprecated posts**: `chip-deprecated`, labeled "Deprecated". The title stays
  in `text`. Old articles remain readable.

### Article

- **Header block**: date in `meta-date`, relative age in the same style, an
  optional `chip-deprecated`, the title in `article-title`, the summary in
  `article-summary`, and then a `divider`.
- **Deprecated notice**: deprecated articles also open with a `callout-warning`
  in Japanese that explains why: 「この記事は公開から時間が経っており、内容が古い可能性があります。」
- **Prose** (`prose`):
  - Links are always underlined with `text-underline-offset: 0.2em` and
    `text-decoration-thickness: 1px`. The underline color is `link` at 40%
    opacity and becomes solid on hover. Color is never the only cue.
  - `h2` and `h3` use `prose-h2` and `prose-h3`. On hover, a `#` anchor link
    appears in `text-subtle` to the left of the heading on desktop.
  - List markers use `text-subtle`.
  - Blockquotes have a 3px `border-strong` rule on the left, with text in
    `text-muted`.
  - Tables have a `label-md` header row in `text-muted`, `border` row dividers,
    and tabular figures. Numeric columns are right-aligned through Markdown
    column alignment. Tables scroll horizontally inside their own named,
    keyboard-focusable wrapper.
  - Long URLs and unbroken words wrap within the reading column. Code blocks
    preserve their line breaks and scroll independently.
  - `<hr>` is a `divider` with `2xl` space above and below.
- **Images**: full reading width, `lg` radius, 1px `border`. If the alt text
  should also be visible, show it below the image as a caption in `body-sm` and
  `text-subtle`. In the dark theme, images render at `filter: brightness(0.92)`
  to soften bright screenshots. Never invert images.
- **Author card**: the intro block reused at the end of the article, followed by
  a `← Writing` link.

### Code

- **`code-inline`**: `surface-muted` fill, `sm` radius, `text` color. Do not
  color inline code with an accent. It is already distinct.
- **`code-block`**: `surface-muted` fill, `lg` radius, `md` padding, no border.
- **`code-block-header`**: a 40px band across the top of every code block,
  one tone deeper (`surface-muted-strong`) so the block reads as a labeled
  sheet. The language label sits at the top left in `meta` and `text-muted`
  (`text-subtle` drops below 4.5:1 on the band). Blocks without a language, or
  marked `plaintext`, are labeled `text` so the band never starts empty. A
  copy button sits at the top right, inset 4px from the top and right edges, as a
  ghost button that appears on hover and on focus within the block. On touch
  devices the button stays visible with a
  44px hit area inside a 52px band. Copy failures remain visible with guidance
  to select the code manually, and the button allows another attempt. The code
  itself is a named, keyboard-focusable horizontal scroller.
  The band stays neutral: it is chrome, not an annotation, so it never takes
  iris or saffron.
- **Highlighted lines** (`code-line-highlight`): a `primary-soft` fill plus a
  2px `link` bar on the left edge, so the highlight survives without color.
- **Highlighted characters** (`code-chars-highlight`): the marker in code,
  using `highlight` / `highlight-dark`.
- Syntax colors come from Shiki's `github-light` and `github-dark-default`
  themes, which switch with the page theme. Their comment colors fall below
  4.5:1 on `surface-muted`, so comments are recolored to `text-subtle` /
  `text-subtle-dark`. The block background always comes from `surface-muted`,
  not from the Shiki theme.

### Callouts

GitHub-style alerts (`> [!NOTE]`, `[!TIP]`, `[!WARNING]`, `[!CAUTION]`) render
as callouts. Each callout has an `lg` radius, `md` padding, a 16px Lucide icon,
and a label in the status color (the component's `textColor`). The body text
stays in `text` / `text-dark`. There is no border and no left stripe.

| Alert   | Component         | Label  | Icon             |
| ------- | ----------------- | ------ | ---------------- |
| NOTE    | `callout-note`    | メモ   | `info`           |
| TIP     | `callout-tip`     | ヒント | `lightbulb`      |
| WARNING | `callout-warning` | 注意   | `triangle-alert` |
| CAUTION | `callout-caution` | 警告   | `octagon-alert`  |

### Search (command menu)

- `command-menu` is 560px wide, centered at 20vh from the top, over
  `command-menu-scrim`. On mobile it has `gutter-mobile` side margins and sits
  16px from the top. Its height is capped by the dynamic viewport, with the
  results scrolling inside the panel.
- The input row is 48px tall with no visible border, separated from results by a
  `divider`. A visible 44px close button sits beside the input.
- Result rows are at least 40px tall, or 44px on touch devices, inside 4px list
  padding, so their `md` corners nest in the menu's `lg` corners. The keyboard-selected row uses
  `command-item-selected`. Post titles wrap in full; dates sit below them on
  mobile and in a separate column on desktop.
- Empty state: 「"{query}" に一致する記事はありません」 in `body-sm` and
  `text-subtle`. Do not show an illustration.
- The command menu also holds the theme actions: ライトテーマ, ダークテーマ, and
  システム設定に合わせる.
- Closing the menu clears the query. Escape during Japanese text composition
  remains available to the input method.
- Focus moves to the input on opening and returns to the previous control on
  dismissal.

### Controls

These are used mainly by the tools pages.

- **`button-primary`**: an iris fill. Use at most one per view, for the action
  the page exists for (for example, "Copy command").
- **`button-secondary`**: a `surface` fill with a 1px `border-strong` outline.
- **Ghost button**: transparent until hover (`button-ghost-hover`). Use it for
  icon buttons and copy buttons.
- Sizes are 40px (default) and 32px (dense rows only). With an icon and a label,
  the icon is 16px with an 8px gap.
- **`input`**: 40px tall with a 1px `border-strong` outline. Placeholders use
  `text-subtle`. Labels sit above in `label-md`. Helper text sits below in
  `body-sm` and `text-muted`.
- **Validation**: the outline becomes `error`, and an icon plus a message in
  `field-error` appears below. The message says what is wrong and how to fix it.
- **Checkbox**: 18px, `sm` radius, 1px `border-strong` outline. When checked, it
  uses `checkbox-checked` with a white check.
- **Disabled**: `surface-muted` fill and `text-subtle` text, with no opacity
  tricks. Disabled controls do not show hover states.
- **Focus** (all interactive elements): a 2px `link` / `link-dark` outline with
  a 2px offset, shown on `:focus-visible` only. It never changes layout.

### Footer

`footer`: the copyright and the theme control, separated from the content by a
`divider`. The theme control is a three-part segmented control (System · Light ·
Dark) on a `surface-muted` track with 4px padding and `sm` segments. The
selected segment has a `surface` fill and `text` color. The others are
`text-subtle`.

## Motion

Motion is feedback, not decoration. Nothing animates on page load or on scroll.

| Name      | Duration | Use                           |
| --------- | -------- | ----------------------------- |
| `quick`   | 120ms    | Hover and focus color changes |
| `draw`    | 200ms    | The marker stroke             |
| `overlay` | 160ms    | Command menu and tooltips     |

All three use `cubic-bezier(0.2, 0, 0, 1)`: fast start, soft landing, no
overshoot.

- **Marker stroke**: the band or bar grows from left to right over `draw`
  (`background-size` from 0% to 100%). Removing hover clears it instantly. This
  is the only motion with personality.
- **Command menu**: fades in and scales from 98% to 100% over `overlay`. It
  closes faster than it opens.
- **`prefers-reduced-motion: reduce`**: every duration becomes 0ms. The marker
  appears in its final state.

## Iconography & Imagery

- **UI icons**: Lucide, 16px inline and 20px standalone, `stroke-width: 1.75`,
  colored with `currentColor`. Do not mix icon families inside UI controls.
- **Brand marks** (GitHub, X, Bluesky, Mastodon, Facebook, Zenn) come from one
  source (Font Awesome Brands today). They are monochrome and use
  `currentColor`.
- **Favicon and app icon**: unchanged. `public/icon.svg`, `favicon.ico`,
  `apple-touch-icon.png`, and the manifest icons are part of the logo and are
  not redesigned.
- **Social preview image** (`/api/og`, 1200×630): keep the logo SVG exactly as
  it is rendered today, including its `#252525` wordmark, at the top left. So
  that the logo stays legible, the background stays light: use `background`
  (#FAF9FC). The title is `text`, Noto Sans JP 700 at 60px, at most three lines,
  left aligned with 80px margins. Every title line carries the marker band in
  `highlight`, the one saffron moment on the card. The OG renderer (Satori)
  cannot break Japanese at phrase boundaries or paint a background per line, so
  the title is laid out as wrapping phrase segments that each carry the band.
  Noto Sans JP replaces the current M PLUS Rounded for the title only.
- **Article images**: mostly 16:9 screenshots. Export them at 2× and give them
  descriptive Japanese alt text. Do not add decorative stock images.

## Do's and Don'ts

- **Do** keep iris for things you can act on and for the author's annotations
  (note callouts, highlighted code lines). Anything else in iris becomes a
  neutral.
- **Do** keep saffron for marking. If saffron appears outside selection,
  `<mark>`, highlighted code, and the marker stroke, remove it.
- **Do** leave the logo, favicon, and app icons untouched. Treat them as fixed
  artwork, not as part of the token system.
- **Do** put `on-secondary` on any saffron fill, in both themes.
- **Do** check every new color pair in both themes, and add it to the
  `components` tokens so the linter checks it.
- **Do** underline links in prose and keep `:focus-visible` rings on every
  interactive element.
- **Do** review layouts with real articles: long Japanese titles, code with
  Japanese comments, 16:9 screenshots, and tables.
- **Don't** set text in saffron or put white text on saffron.
- **Don't** use light-theme iris (`link`) as text on dark surfaces. Use
  `link-dark`.
- **Don't** add a third accent or an info blue. Notes use iris.
- **Don't** use gradients, glows, glassmorphism, textures, ruled-paper
  backgrounds, or handwriting fonts. The notebook is a reference, not a costume.
  The logo's own gradient is the only exception.
- **Don't** lay out the index as cards, and don't give articles cover images.
- **Don't** set Japanese in italics or in weights below 400.
- **Don't** use opacity to fade text or controls. Use `text-muted`,
  `text-subtle`, or the disabled tokens.
- **Don't** animate on load or on scroll, and don't let anything bounce.

## Implementation Notes

### Theme switching

- Follow `prefers-color-scheme` by default. A choice made in the footer or the
  command menu (System / Light / Dark) is stored in `localStorage`.
- Apply the `.dark` class on `<html>` before first paint with an inline script,
  so the page never flashes the wrong theme. Keep the existing
  `@custom-variant dark` in `globals.css`.
- Set `color-scheme: light dark` on `:root`, and add one
  `<meta name="theme-color">` per scheme using `background` and
  `background-dark`.

### Mapping to the existing CSS variables

The codebase uses shadcn/ui variables. Map them to these tokens, and add the
missing roles as new variables. shadcn's `--secondary` is a neutral surface,
not the brand secondary. Never map saffron to it.

| CSS variable                                | Token (light)               | Token (dark)                                       |
| ------------------------------------------- | --------------------------- | -------------------------------------------------- |
| `--background`                              | `background`                | `background-dark`                                  |
| `--foreground`                              | `text`                      | `text-dark`                                        |
| `--card`, `--popover`                       | `surface`                   | `surface-dark`                                     |
| `--card-foreground`, `--popover-foreground` | `text`                      | `text-dark`                                        |
| `--primary`                                 | `primary`                   | `primary`                                          |
| `--primary-foreground`                      | `on-primary`                | `on-primary`                                       |
| `--secondary`, `--muted`                    | `surface-muted`             | `surface-muted-dark`                               |
| `--secondary-foreground`                    | `text`                      | `text-dark`                                        |
| `--muted-foreground`                        | `text-muted`                | `text-muted-dark`                                  |
| `--accent`                                  | `primary-soft`              | `primary-soft-dark`                                |
| `--accent-foreground`                       | `text`                      | `text-dark`                                        |
| `--destructive`                             | `error`                     | `error-dark`                                       |
| `--border`                                  | `border`                    | `border-dark`                                      |
| `--input`                                   | `border-strong`             | `border-strong-dark`                               |
| `--ring`                                    | `link`                      | `link-dark`                                        |
| new `--link`                                | `link`                      | `link-dark`                                        |
| new `--text-subtle`                         | `text-subtle`               | `text-subtle-dark`                                 |
| new `--saffron`, `--on-saffron`             | `secondary`, `on-secondary` | same                                               |
| new `--highlight`                           | `highlight`                 | `secondary` (marker bar) / `highlight-dark` (code) |
| new `--success`, `--warning` (+ `-soft`)    | status tokens               | status `-dark` tokens                              |

Remove the unused `--chart-*` and `--sidebar-*` variables when the palette
lands.

### Code highlighting

Configure `rehype-pretty-code` with a `{ light, dark }` theme pair and map its
`data-theme` output to the `.dark` class. Override the block background with
`surface-muted`. Restyle `[data-highlighted-line]` and
`[data-highlighted-chars]` with the code tokens. This replaces the hard-coded
Dracula colors in `src/styles/mdx.css`.

### Validation

```bash
npx @google/design.md lint DESIGN.md
```

Expected result: 0 errors and two `orphaned-tokens` warnings for
`border-strong` and `border-strong-dark`. These outline colors are used by
inputs and buttons, but the component schema has no border property. Any other
warning is a regression.

## Iteration Guide

1. Work on one component at a time and refer to it by its `components` name.
2. Change values here first, run the linter, and then change the CSS.
3. When you add a component that has color, add its `-dark` variant in the same
   edit.
4. Before you add a color, check whether an existing role covers it. The palette
   is meant to stay this small.
5. Build the article page before the home page. Reading comes first.

## Open Questions

Decisions that need the owner's call before or during implementation:

- **Typeface check.** Confirm Atkinson Hyperlegible Next and Mono by setting
  two real articles side by side with the current system stack, on macOS and on
  Windows.
- **Shiki theme pair.** The GitHub pair with recolored comments is the starting
  point. Consider a custom theme drawn from this palette (iris keywords,
  saffron-free) later.
- **Tools shell.** Decide whether tools pages share the blog header and footer
  or keep a standalone layout with the same tokens.
