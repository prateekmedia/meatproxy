html(src) {
  const cap = this.rules.block.html.exec(src);
  if (!cap) return;

  const raw = cap[0];
  const tag = cap[1];
  const isPreformatted = tag === 'pre' || tag === 'script' || tag === 'style';

  const token = {
    type: 'html',
    raw,
    pre: !this.options.sanitizer && isPreformatted,
    text: raw,
  };

  if (this.options.sanitize) {
    const sanitized = this.options.sanitizer ? this.options.sanitizer(raw) : escape(raw);
    token.type = 'paragraph';
    token.text = sanitized;
    token.tokens = this.lexer.inline(sanitized);
  }

  return token;
}
