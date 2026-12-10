export default function addMonths(
  dirtyDate: Date | number,
  dirtyAmount: number
): Date {
  function toDate(argument: Date | number): Date {
    if (argument instanceof Date) {
      return new Date(argument.getTime())
    }
    if (typeof argument === 'number') {
      return new Date(argument)
    }
    return new Date(NaN)
  }

  function toInteger(value: number): number {
    if (value === null || value === true || value === false) {
      return NaN
    }
    const number = Number(value)
    if (Number.isNaN(number)) {
      return number
    }
    return number < 0 ? Math.ceil(number) : Math.floor(number)
  }

  if (arguments.length < 2) {
    throw new TypeError(
      `2 arguments required, but only ${arguments.length} present`
    )
  }

  const date = toDate(dirtyDate)
  const amount = toInteger(dirtyAmount)

  if (Number.isNaN(amount)) {
    return new Date(NaN)
  }
  if (amount === 0) {
    return date
  }

  const dayOfMonth = date.getDate()

  // Find the last day of the target month, then clamp the original day to it
  // so e.g. Jan 31 + 1 month gives Feb 28/29 instead of overflowing into March.
  const endOfTargetMonth = new Date(date.getTime())
  endOfTargetMonth.setMonth(date.getMonth() + amount + 1, 0)
  const daysInTargetMonth = endOfTargetMonth.getDate()

  if (dayOfMonth >= daysInTargetMonth) {
    return endOfTargetMonth
  }

  date.setFullYear(
    endOfTargetMonth.getFullYear(),
    endOfTargetMonth.getMonth(),
    dayOfMonth
  )
  return date
}
