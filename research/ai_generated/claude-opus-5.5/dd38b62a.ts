export default function differenceInBusinessDays(
  dirtyDateLeft: Date | number,
  dirtyDateRight: Date | number
): number {
  const MS_PER_DAY = 24 * 60 * 60 * 1000


  function toDate(argument: Date | number): Date {
    if (argument instanceof Date) return new Date(argument.getTime())
    if (typeof argument === 'number') return new Date(argument)
    return new Date(NaN)
  }

  function startOfDay(date: Date): Date {
    const result = new Date(date.getTime())
    result.setHours(0, 0, 0, 0)
    return result
  }

  function calendarDaysBetween(left: Date, right: Date): number {
    // Compare in UTC terms so DST shifts don't produce fractional days.
    const leftUtc =
      Date.UTC(left.getFullYear(), left.getMonth(), left.getDate())
    const rightUtc =
      Date.UTC(right.getFullYear(), right.getMonth(), right.getDate())
    return Math.round((leftUtc - rightUtc) / MS_PER_DAY)
  }

  function isWeekend(date: Date): boolean {
    const day = date.getDay()
    return day === 0 || day === 6
  }

  if (arguments.length < 2) {
    throw new TypeError(
      `2 arguments required, but only ${arguments.length} present`
    )
  }

  const left = startOfDay(toDate(dirtyDateLeft))
  const right = startOfDay(toDate(dirtyDateRight))

  if (Number.isNaN(left.getTime()) || Number.isNaN(right.getTime())) {
    return NaN
  }

  const calendarDays = calendarDaysBetween(left, right)
  const sign = calendarDays < 0 ? -1 : 1
  const fullWeeks = Math.trunc(calendarDays / 7)

  let result = fullWeeks * 5

  // Walk the leftover (< 7) days, counting only weekdays.
  const cursor = new Date(right.getTime())
  cursor.setDate(cursor.getDate() + fullWeeks * 7)

  while (calendarDaysBetween(left, cursor) !== 0) {
    if (!isWeekend(cursor)) {
      result += sign
    }
    cursor.setDate(cursor.getDate() + sign)
  }

  return result === 0 ? 0 : result
}
