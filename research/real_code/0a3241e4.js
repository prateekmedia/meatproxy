autolink(src, mangle) {
  const cap = this.rules.inline.autolink.exec(src);
  if (cap) {
    let text, href;
    if (cap[2] === '@') {
      text = escape(this.options.mangle ? mangle(cap[1]) : cap[1]);
      href = 'mailto:' + text;
    } else {
      text = escape(cap[1]);
      href = text;
    }

    return {
      type: 'link',
      raw: cap[0],
      text,
      href,
      tokens: [
        {
          type: 'text',
          raw: text,
          text
        }
      ]
    };
  }
}
