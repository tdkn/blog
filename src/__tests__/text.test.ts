import { describe, expect, it } from "vitest";

import { toHeadingId } from "~/lib/heading-id";
import { toTitleSegments } from "~/lib/title-segments";

describe(toHeadingId, () => {
  it("keeps Japanese text and joins words with hyphens", () => {
    expect(toHeadingId("従来の Info.plist による設定")).toBe("従来の-infoplist-による設定");
  });

  it("drops punctuation and surrounding whitespace", () => {
    expect(toHeadingId("  What's new?  ")).toBe("whats-new");
  });
});

describe(toTitleSegments, () => {
  it("keeps particles and katakana compounds with the word before them", () => {
    expect(
      toTitleSegments("iOS 26 の Liquid Glass 効果をランタイムで動的に切り替えるテクニック"),
    ).toStrictEqual([
      "iOS ",
      "26 の ",
      "Liquid ",
      "Glass ",
      "効果を",
      "ランタイムで",
      "動的に",
      "切り替える",
      "テクニック",
    ]);
  });

  it("never starts a segment with punctuation", () => {
    expect(
      toTitleSegments("なぜ Ghostty で option+backspace が効かない？").every(
        (segment) => !segment.startsWith("？"),
      ),
    ).toBeTruthy();
  });

  it("joins the segments back into the original title", () => {
    const title = "個人用の Agent Skills を Git に乗せずプロジェクト内に置く";

    expect(toTitleSegments(title).join("")).toBe(title);
  });
});
