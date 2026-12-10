function indentCodeCompensation(raw, text) {
  if (!raw || !text) {
    return text || '';
  }

  const fenceIndent = raw.match(/^(\s+)(?:```)/);
  if (!fenceIndent) {
    return text;
  }

  const indentWidth = fenceIndent[1].length;

  return text
    .split('\n')
    .map((line) => {
      const leading = line.match(/^\s+/);
      if (!leading) {
        return line;
      }
      // Strip at most as much whitespace as the opening fence was indented.
      const strip = Math.min(leading[0].length, indentWidth);
      return line.slice(strip);
    })
    .join('\n');
}
