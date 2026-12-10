tag(src) {
  const cap = this.rules.inline.tag.exec(src);
  if (cap) {
    if (!this.lexer.state.inLink && /^<a /i.test(cap[0])) {
      this.lexer.state.inLink = true;
    } else if (this.lexer.state.inLink && /^<\/a>/i.test(cap[0])) {
      this.lexer.state.inLink = false;
    }
    if (!this.lexer.state.inRawBlock && /^<(pre|code|kbd|script)(\s|>)/i.test(cap[0])) {
      this.lexer.state.inRawBlock = true;
    } else if (this.lexer.state.inRawBlock && /^<\/(pre|code|kbd|script)(\s|>)/i.test(cap[0])) {
      this.lexer.state.inRawBlock = false;
    }

    return {
      type: this.options.sanitize
        ? 'text'
        : 'html',
      raw: cap[0],
      inLink: this.lexer.state.inLink,
      inRawBlock: this.lexer.state.inRawBlock,
      text: this.options.sanitize
        ? (this.options.sanitizer
          ? this.options.sanitizer(cap[0])
          : escape(cap[0]))
        : cap[0]
    };
  }
}
