code(code, infostring, escaped) {
  function escapeHtml(value) {
    const ESCAPE_TEST = /[&<>"']/;
    const ESCAPE_REPLACE = /[&<>"']/g;
    const ESCAPE_MAP = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return ESCAPE_TEST.test(value)
      ? value.replace(ESCAPE_REPLACE, (ch) => ESCAPE_MAP[ch])
      : value;
  }

  const source = (code || '').replace(/\n$/, '') + '\n';
  const lang = ((infostring || '').match(/\S*/) || [''])[0];

  let body = source;
  let isEscaped = Boolean(escaped);

  if (this.options.highlight) {
    const highlighted = this.options.highlight(source, lang);
    if (highlighted != null && highlighted !== source) {
      body = highlighted;
      isEscaped = true;
    }
  }

  const content = isEscaped ? body : escapeHtml(body);

  if (!lang) {
    return `<pre><code>${content}</code></pre>\n`;
  }

  const className = `${this.options.langPrefix || 'language-'}${escapeHtml(lang)}`;
  return `<pre><code class="${className}">${content}</code></pre>\n`;
}
