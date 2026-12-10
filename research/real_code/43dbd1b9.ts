function parseDate(dateString: string, year: number): Date {
  // Invalid ISO-formatted year
  if (year === null) return new Date(NaN)

  const captures = dateString.match(dateRegex)
  // Invalid ISO-formatted string
  if (!captures) return new Date(NaN)

  const isWeekDate = !!captures[4]
  const dayOfYear = parseDateUnit(captures[1])
  const month = parseDateUnit(captures[2]) - 1
  const day = parseDateUnit(captures[3])
  const week = parseDateUnit(captures[4])
  const dayOfWeek = parseDateUnit(captures[5]) - 1

  if (isWeekDate) {
    if (!validateWeekDate(year, week, dayOfWeek)) {
      return new Date(NaN)
    }
    return dayOfISOWeekYear(year, week, dayOfWeek)
  } else {
    const date = new Date(0)
    if (
      !validateDate(year, month, day) ||
      !validateDayOfYearDate(year, dayOfYear)
    ) {
      return new Date(NaN)
    }
    date.setUTCFullYear(year, month, Math.max(dayOfYear, day))
    return date
  }
}
