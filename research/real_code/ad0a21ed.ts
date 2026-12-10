function parseYear(dateString: string, additionalDigits: number): ParsedYear {
  const regex = new RegExp(
    '^(?:(\\d{4}|[+-]\\d{' +
      (4 + additionalDigits) +
      '})|(\\d{2}|[+-]\\d{' +
      (2 + additionalDigits) +
      '})$)'
  )

  const captures = dateString.match(regex)
  // Invalid ISO-formatted year
  if (!captures) return { year: NaN, restDateString: '' }

  const year = captures[1] ? parseInt(captures[1]) : null
  const century = captures[2] ? parseInt(captures[2]) : null

  // either year or century is null, not both
  return {
    year: century === null ? (year as number) : century * 100,
    restDateString: dateString.slice((captures[1] || captures[2]).length),
  }
}
