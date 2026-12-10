export default function lastDayOfWeek(
  dirtyDate: Date | number,
  dirtyOptions?: LocaleOptions & WeekStartOptions
): Date {
  function toDate(argument: Date | number): Date {
    if (argument instanceof Date) return new Date(argument.getTime())
    if (typeof argument === 'number') return new Date(argument)
    return new Date(NaN)
  }

  function toInteger(value: unknown): number {
    const number = Number(value)
    if (value === null || value === true || value === false || Number.isNaN(number)) {
      return NaN
    }
    return number < 0 ? Math.ceil(number) : Math.floor(number)
  }

  if (arguments.length < 1) {
    throw new TypeError('1 argument required, but only 0 present')
  }

  const options = dirtyOptions ?? {}
  const localeWeekStartsOn = options.locale?.options?.weekStartsOn
  const defaultWeekStartsOn =
    localeWeekStartsOn == null ? 0 : toInteger(localeWeekStartsOn)
  const weekStartsOn =
    options.weekStartsOn == null
      ? defaultWeekStartsOn
      : toInteger(options.weekStartsOn)

  if (!(weekStartsOn >= 0 && weekStartsOn <= 6)) {
    throw new RangeError('weekStartsOn must be between 0 and 6')
  }

  const date = toDate(dirtyDate)
  const day = date.getDay()
  const daysUntilWeekEnd = (weekStartsOn - day + 6) % 7

  date.setHours(0, 0, 0, 0)
  date.setDate(date.getDate() + daysUntilWeekEnd)
  return date
}