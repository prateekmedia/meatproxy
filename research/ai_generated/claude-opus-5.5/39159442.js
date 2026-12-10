emStrong(src, maskedSrc, prevChar = '') {
  const PUNCT_OR_SPACE = /[\s!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]/;
  if (!src) return;

  const opener = /^(\*+|_+)(?=\S)/.exec(src);
  if (!opener) return;

  const delim = opener[1];
  const char = delim[0];

  // Intraword underscores never open emphasis.
  if (char === '_' && prevChar && !PUNCT_OR_SPACE.test(prevChar)) return;

  const masked = maskedSrc || src;
  const openLen = delim.length;
  let pos = openLen;

  while (pos < masked.length) {
    const runStart = masked.indexOf(char, pos);
    if (runStart === -1) return;

    let runEnd = runStart;
    while (masked[runEnd] === char) runEnd++;

    const before = masked[runStart - 1];
    const after = masked[runEnd];
    const rightFlanking = before !== undefined && !/\s/.test(before);
    const closesHere =
      rightFlanking && (char === '*' || after === undefined || PUNCT_OR_SPACE.test(after));

    if (!closesHere) {
      pos = runEnd;
      continue;
    }

    const closeLen = runEnd - runStart;
    const useLen = openLen >= 2 && closeLen >= 2 ? 2 : 1;
    const contentStart = openLen - useLen;

    // Only consume from the innermost opener; extra leading delimiters stay literal.
    if (contentStart > 0) return;

    const raw = src.slice(0, runStart + useLen);
    const text = src.slice(useLen, runStart);
    if (!text) return;

    return {
      type: useLen === 2 ? 'strong' : 'em',
      raw,
      text,
      tokens: this.lexer.inlineTokens(text),
    };
  }
}
