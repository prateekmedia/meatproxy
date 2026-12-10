export default function sub(date: Date | number, duration: Duration): Date {
  function toDate(argument: Date | number): Date {
    if (argument instanceof Date) return new Date(argument.getTime())
    if (typeof argument === 'number') return new Date(argument)
    return new Date(NaN)
  }

  function toInteger(value: number | undefined): number {
    if (value == null) return 0
    const number = Number(value)
    if (Number.isNaN(number)) return 0
    return number < 0 ? Math.ceil(number) : Math.floor(number)
  }

  function subMonths(date: Date, amount: number): Date {
    if (amount === 0) return date

    const result = new Date(date.getTime())
    const dayOfMonth = result.getDate()

    const endOfTargetMonth = new Date(result.getTime())
    endOfTargetMonth.setMonth(result.getMonth() - amount + 1, 0)

    if (dayOfMonth >= endOfTargetMonth.getDate()) {
      return endOfTargetMonth
    }

    result.setFullYear(
      endOfTargetMonth.getFullYear(),
      endOfTargetMonth.getMonth(),
      dayOfMonth
    )
    return result
  }

  if (arguments.length < 2) {
    throw new TypeError(
      `2 arguments required, but only ${arguments.length} present`
    )
  }

  if (!duration || typeof duration !== 'object') {
    return new Date(NaN)
  }

  const years = toInteger(duration.years)
  const months = toInteger(duration.months)
  const weeks = toInteger(duration.weeks)
  const days = toInteger(duration.days)
  const hours = toInteger(duration.hours)
  const minutes = toInteger(duration.minutes)
  const seconds = toInteger(duration.seconds)

  // Calendar units first (months clamp to the end of month), then days in
  // local time, then exact time units.
  const withoutMonths = subMonths(toDate(date), months + years * 12)

  const withoutDays = new Date(withoutMonths.getTime())
  withoutDays.setDate(withoutDays.getDate() - (days + weeks * 7))

  const msToSubtract = ((hours * 60 + minutes) * 60 + seconds) * 1000
  return new Date(withoutDays.getTime() - msToSubtract)
}