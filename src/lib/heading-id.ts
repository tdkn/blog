/** Builds a fragment id from heading text, keeping Japanese characters readable in the URL. */
export const toHeadingId = (text: string): string =>
  text
    .trim()
    .toLowerCase()
    .replaceAll(/[^\p{L}\p{N}\s-]/gu, "")
    .replaceAll(/\s+/gu, "-");
