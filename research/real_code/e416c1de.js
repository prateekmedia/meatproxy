heading(src) {
  const cap = this.rules.block.heading.exec(src);
  if (cap) {
    let text = cap[2].trim();

    // remove trailing #s
    if (/#$/.test(text)) {
      const trimmed = rtrim(text, '#');
      if (this.options.pedantic) {
        text = trimmed.trim();
      } else if (!trimmed || / $/.test(trimmed)) {
        // CommonMark requires space before trailing #s
        text = trimmed.trim();
      }
    }

    const token = {
      type: 'heading',
      raw: cap[0],
      depth: cap[1].length,
      text: text,
      tokens: []
    };
    this.lexer.inline(token.text, token.tokens);
    return token;
  }
}
