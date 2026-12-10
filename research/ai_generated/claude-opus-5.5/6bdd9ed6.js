function parseNDigitsSigned(n, string, valueCallback) {
  if (typeof string !== 'string' || string.length === 0) {
    return null;
  }

  const pattern = new RegExp(`^-?\\d{1,${n}}`);
  const match = string.match(pattern);
  if (!match) {
    return null;
  }

  const raw = match[0];
  const parsed = parseInt(raw, 10);

  return {
    value: valueCallback ? valueCallback(parsed) : parsed,
    rest: string.slice(raw.length),
  };
}
