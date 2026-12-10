export default function sub(
  date: Date | number,
  duration: Duration
): Date {
  requiredArgs(2, arguments)

  if (!duration || typeof duration !== 'object') return new Date(NaN)

  const years = duration.years ? toInteger(duration.years) : 0
  const months = duration.months ? toInteger(duration.months) : 0
  const weeks = duration.weeks ? toInteger(duration.weeks) : 0
  const days = duration.days ? toInteger(duration.days) : 0
  const hours = duration.hours ? toInteger(duration.hours) : 0
  const minutes = duration.minutes ? toInteger(duration.minutes) : 0
  const seconds = duration.seconds ? toInteger(duration.seconds) : 0

  // Subtract years and months
  const dateWithoutMonths = subMonths(date, months + years * 12)

  // Subtract weeks and days
  const dateWithoutDays = subDays(dateWithoutMonths, days + weeks * 7)

  // Subtract hours, minutes and seconds
  const minutestoSub = minutes + hours * 60
  const secondstoSub = seconds + minutestoSub * 60
  const mstoSub = secondstoSub * 1000
  const finalDate = new Date(dateWithoutDays.getTime() - mstoSub)

  return finalDate
}
