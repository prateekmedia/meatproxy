export function isValid(m) {
  if (!m) {
    return false;
  }

  if (m._isValid != null) {
    return m._isValid;
  }

  const flags = getParsingFlags(m);
  const hasParsedParts = flags.parsedDateParts.some((part) => part != null);
  const meridiemOk = !flags.meridiem || (flags.meridiem && hasParsedParts);

  let valid =
    m._d instanceof Date &&
    !isNaN(m._d.getTime()) &&
    flags.overflow < 0 &&
    !flags.empty &&
    !flags.invalidEra &&
    !flags.invalidMonth &&
    !flags.invalidWeekday &&
    !flags.weekdayMismatch &&
    !flags.nullInput &&
    !flags.invalidFormat &&
    !flags.userInvalidated &&
    meridiemOk;

  if (m._strict) {
    valid =
      valid &&
      flags.charsLeftOver === 0 &&
      flags.unusedTokens.length === 0 &&
      flags.bigHour === undefined;
  }

  // Frozen objects can't cache; otherwise memoize the result.
  if (Object.isFrozen == null || !Object.isFrozen(m)) {
    m._isValid = valid;
  }

  return valid;
}
