export default function eachQuarterOfInterval(dirtyInterval: Interval): Date[] {
  requiredArgs(1, arguments)

  const interval = dirtyInterval || {}
  const startDate = toDate(interval.start)
  const endDate = toDate(interval.end)

  var endTime = endDate.getTime()

  // Throw an exception if start date is after end date or if any date is `Invalid Date`
  if (!(startDate.getTime() <= endTime)) {
    throw new RangeError('Invalid interval')
  }

  const startDateQuarter = startOfQuarter(startDate)
  const endDateQuarter = startOfQuarter(endDate)

  endTime = endDateQuarter.getTime()

  const quarters = []

  var currentQuarter = startDateQuarter

  while (currentQuarter.getTime() <= endTime) {
    quarters.push(toDate(currentQuarter))
    currentQuarter = addQuarters(currentQuarter, 1)
  }

  return quarters
}
