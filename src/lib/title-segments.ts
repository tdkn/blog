const HIRAGANA_ONLY = /^[\p{Script=Hiragana}ー]+$/u;
const KATAKANA_ONLY = /^[\p{Script=Katakana}ー]+$/u;
const ENDS_WITH_KATAKANA = /[\p{Script=Katakana}ー]$/u;

const shouldJoinPrevious = (segment: string, previous: string, isWordLike: boolean): boolean => {
  if (!isWordLike) {
    // Spaces and punctuation stay at the end of the previous phrase, never at the start of a line.
    return true;
  }

  if (HIRAGANA_ONLY.test(segment)) {
    // Particles and okurigana belong to the word before them.
    return true;
  }

  // The word segmenter splits katakana compounds such as ラン + タイム.
  return KATAKANA_ONLY.test(segment) && ENDS_WITH_KATAKANA.test(previous);
};

/**
 * Splits a title into phrases that may wrap independently. Satori cannot break Japanese text at
 * phrase boundaries, so OG images lay out these phrases as separate wrapping items.
 */
export const toTitleSegments = (title: string): string[] => {
  const segments: string[] = [];
  const segmenter = new Intl.Segmenter("ja", { granularity: "word" });

  for (const { isWordLike, segment } of segmenter.segment(title)) {
    const previous = segments.at(-1);

    if (previous !== undefined && shouldJoinPrevious(segment, previous, isWordLike === true)) {
      segments[segments.length - 1] = previous + segment;
    } else {
      segments.push(segment);
    }
  }

  return segments;
};
