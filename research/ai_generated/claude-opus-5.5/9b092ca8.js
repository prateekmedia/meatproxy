function parseNDigits(n, string, valueCallback) {
  const DIGIT_PATTERNS = {
    1: /^\d/,
    2: /^\d{1,2}/,
    3: /^\d{1,3}/,
    4: /^\d{1,4}/,
  };
  if (typeof string !== 'string' || string.length === 0) {
    return null;
  }

  const pattern = DIGIT_PATTERNS[n] || new RegExp(`^\\d{1,${n}}`);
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
