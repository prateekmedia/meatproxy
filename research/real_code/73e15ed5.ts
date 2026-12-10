export default function eachMinuteOfInterval(
  interval: Interval,
  options?: StepOptions
): Date[] {
  requiredArgs(1, arguments)

  const startDate = startOfMinute(toDate(interval.start))
  const endDate = toDate(interval.end)

  const startTime = startDate.getTime()
  const endTime = endDate.getTime()

  if (startTime >= endTime) {
    throw new RangeError('Invalid interval')
  }

  const dates = []

  let currentDate = startDate

  const step = options && 'step' in options ? Number(options.step) : 1
  if (step < 1 || isNaN(step))
    throw new RangeError(
      '`options.step` must be a number equal or greater than 1'
    )

  while (currentDate.getTime() <= endTime) {
    dates.push(toDate(currentDate))
    currentDate = addMinutes(currentDate, step)
  }

  return dates
}
