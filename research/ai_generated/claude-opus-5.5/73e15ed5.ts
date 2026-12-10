export default function eachMinuteOfInterval(
  interval: Interval,
  options?: StepOptions
): Date[] {
  const MS_PER_MINUTE = 60 * 1000

  function toDate(argument: Date | number): Date {
    if (argument instanceof Date) return new Date(argument.getTime())
    if (typeof argument === 'number') return new Date(argument)
    return new Date(NaN)
  }

  function startOfMinute(date: Date): Date {
    const result = new Date(date.getTime())
    result.setSeconds(0, 0)
    return result
  }

  if (!interval) {
    throw new TypeError('1 argument required, but only 0 present')
  }

  const start = startOfMinute(toDate(interval.start))
  const end = toDate(interval.end)

  const startTime = start.getTime()
  const endTime = end.getTime()

  if (Number.isNaN(startTime) || Number.isNaN(endTime)) {
    throw new RangeError('Invalid interval')
  }
  if (startTime > endTime) {
    throw new RangeError('Invalid interval: start must not be after end')
  }

  const step = options?.step ?? 1
  if (!Number.isFinite(step) || step < 1) {
    throw new RangeError('`options.step` must be a number equal to or greater than 1')
  }

  const minutes: Date[] = []
  for (let time = startTime; time <= endTime; time += step * MS_PER_MINUTE) {
    minutes.push(new Date(time))
  }

  return minutes
}