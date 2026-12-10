emStrong(src, maskedSrc, prevChar = '') {
  let match = this.rules.inline.emStrong.lDelim.exec(src);
  if (!match) return;

  // _ can't be between two alphanumerics. \p{L}\p{N} includes non-english alphabet/numbers as well
  if (match[3] && prevChar.match(/[\p{L}\p{N}]/u)) return;

  const nextChar = match[1] || match[2] || '';

  if (!nextChar || (nextChar && (prevChar === '' || this.rules.inline.punctuation.exec(prevChar)))) {
    const lLength = match[0].length - 1;
    let rDelim, rLength, delimTotal = lLength, midDelimTotal = 0;

    const endReg = match[0][0] === '*' ? this.rules.inline.emStrong.rDelimAst : this.rules.inline.emStrong.rDelimUnd;
    endReg.lastIndex = 0;

    // Clip maskedSrc to same section of string as src (move to lexer?)
    maskedSrc = maskedSrc.slice(-1 * src.length + lLength);

    while ((match = endReg.exec(maskedSrc)) != null) {
      rDelim = match[1] || match[2] || match[3] || match[4] || match[5] || match[6];

      if (!rDelim) continue; // skip single * in __abc*abc__

      rLength = rDelim.length;

      if (match[3] || match[4]) { // found another Left Delim
        delimTotal += rLength;
        continue;
      } else if (match[5] || match[6]) { // either Left or Right Delim
        if (lLength % 3 && !((lLength + rLength) % 3)) {
          midDelimTotal += rLength;
          continue; // CommonMark Emphasis Rules 9-10
        }
      }

      delimTotal -= rLength;

      if (delimTotal > 0) continue; // Haven't found enough closing delimiters

      // Remove extra characters. *a*** -> *a*
      rLength = Math.min(rLength, rLength + delimTotal + midDelimTotal);

      // Create `em` if smallest delimiter has odd char count. *a***
      if (Math.min(lLength, rLength) % 2) {
        const text = src.slice(1, lLength + match.index + rLength);
        return {
          type: 'em',
          raw: src.slice(0, lLength + match.index + rLength + 1),
          text,
          tokens: this.lexer.inlineTokens(text, [])
        };
      }

      // Create 'strong' if smallest delimiter has even char count. **a***
      const text = src.slice(2, lLength + match.index + rLength - 1);
      return {
        type: 'strong',
        raw: src.slice(0, lLength + match.index + rLength + 1),
        text,
        tokens: this.lexer.inlineTokens(text, [])
      };
    }
  }
}
