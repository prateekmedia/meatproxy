export default function differenceInCalendarWeeks(
  dirtyDateLeft: Date | number,
  dirtyDateRight: Date | number,
  dirtyOptions?: LocaleOptions & WeekStartOptions
): number {
  requiredArgs(2, arguments)

  const startOfWeekLeft = startOfWeek(dirtyDateLeft, dirtyOptions)
  const startOfWeekRight = startOfWeek(dirtyDateRight, dirtyOptions)

  const timestampLeft =
    startOfWeekLeft.getTime() - getTimezoneOffsetInMilliseconds(startOfWeekLeft)
  const timestampRight =
    startOfWeekRight.getTime() -
    getTimezoneOffsetInMilliseconds(startOfWeekRight)

  // Round the number of days to the nearest integer
  // because the number of milliseconds in a week is not constant
  // (e.g. it's different in the week of the daylight saving time clock shift)
  return Math.round((timestampLeft - timestampRight) / MILLISECONDS_IN_WEEK)
}
