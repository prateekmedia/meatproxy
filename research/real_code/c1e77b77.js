html(src) {
  const cap = this.rules.block.html.exec(src);
  if (cap) {
    const token = {
      type: 'html',
      raw: cap[0],
      pre: !this.options.sanitizer
        && (cap[1] === 'pre' || cap[1] === 'script' || cap[1] === 'style'),
      text: cap[0]
    };
    if (this.options.sanitize) {
      token.type = 'paragraph';
      token.text = this.options.sanitizer ? this.options.sanitizer(cap[0]) : escape(cap[0]);
      token.tokens = [];
      this.lexer.inline(token.text, token.tokens);
    }
    return token;
  }
}
