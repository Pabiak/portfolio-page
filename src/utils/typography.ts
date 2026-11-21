// Polish typography: one-letter words (and "na") must not end a line.
// Joins them to the next word with a non-breaking space at build time.
export const noOrphans = (text: string) =>
  text.replace(/(?<=^|\s)([aiouwz]|na) +/gi, '$1 ');
