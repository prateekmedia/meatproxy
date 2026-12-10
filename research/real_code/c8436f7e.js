url(src, mangle) {
  let cap;
  if (cap = this.rules.inline.url.exec(src)) {
    let text, href;
    if (cap[2] === '@') {
      text = escape(this.options.mangle ? mangle(cap[0]) : cap[0]);
      href = 'mailto:' + text;
    } else {
      // do extended autolink path validation
      let prevCapZero;
      do {
        prevCapZero = cap[0];
        cap[0] = this.rules.inline._backpedal.exec(cap[0])[0];
      } while (prevCapZero !== cap[0]);
      text = escape(cap[0]);
      if (cap[1] === 'www.') {
        href = 'http://' + text;
      } else {
        href = text;
      }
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
