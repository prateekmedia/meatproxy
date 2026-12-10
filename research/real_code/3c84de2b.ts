export default function lightFormat(
  dirtyDate: Date | number,
  formatStr: string
): string {
  requiredArgs(2, arguments)

  const originalDate = toDate(dirtyDate)

  if (!isValid(originalDate)) {
    throw new RangeError('Invalid time value')
  }

  // Convert the date in system timezone to the same date in UTC+00:00 timezone.
  // This ensures that when UTC functions will be implemented, locales will be compatible with them.
  // See an issue about UTC functions: https://github.com/date-fns/date-fns/issues/376
  const timezoneOffset = getTimezoneOffsetInMilliseconds(originalDate)
  const utcDate = subMilliseconds(originalDate, timezoneOffset)

  const tokens = formatStr.match(formattingTokensRegExp)

  // The only case when formattingTokensRegExp doesn't match the string is when it's empty
  if (!tokens) return ''

  const result = tokens
    .map((substring) => {
      // Replace two single quote characters with one single quote character
      if (substring === "''") {
        return "'"
      }

      const firstCharacter = substring[0]
      if (firstCharacter === "'") {
        return cleanEscapedString(substring)
      }

      const formatter = formatters[firstCharacter as Token]
      if (formatter) {
        return formatter(utcDate, substring)
      }

      if (firstCharacter.match(unescapedLatinCharacterRegExp)) {
        throw new RangeError(
          'Format string contains an unescaped latin alphabet character `' +
            firstCharacter +
            '`'
        )
      }

      return substring
    })
    .join('')

  return result
}
