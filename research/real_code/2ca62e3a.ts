export default function closestTo(
  dirtyDateToCompare: Date | number,
  dirtyDatesArray: Array<Date | number>
): Date | undefined {
  requiredArgs(2, arguments)

  const dateToCompare = toDate(dirtyDateToCompare)

  if (isNaN(Number(dateToCompare))) return new Date(NaN)

  const timeToCompare = dateToCompare.getTime()

  let datesArray: Array<Date | number>
  // `dirtyDatesArray` is undefined or null
  if (dirtyDatesArray == null) {
    datesArray = []

    // `dirtyDatesArray` is Array, Set or Map, or object with custom `forEach` method
  } else if (typeof dirtyDatesArray.forEach === 'function') {
    datesArray = dirtyDatesArray

    // If `dirtyDatesArray` is Array-like Object, convert to Array. Otherwise, make it empty Array
  } else {
    datesArray = Array.prototype.slice.call(dirtyDatesArray)
  }

  let result: Date | undefined
  let minDistance: number
  datesArray.forEach(function (dirtyDate) {
    const currentDate = toDate(dirtyDate)

    if (isNaN(Number(currentDate))) {
      result = new Date(NaN)
      minDistance = NaN
      return
    }

    const distance = Math.abs(timeToCompare - currentDate.getTime())
    if (result == null || distance < Number(minDistance)) {
      result = currentDate
      minDistance = distance
    }
  })

  return result
}
