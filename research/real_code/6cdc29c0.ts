export default function min(dirtyDatesArray: Array<Date | number>): Date {
  requiredArgs(1, arguments)

  let datesArray: Array<Date | number>
  // `dirtyDatesArray` is Array, Set or Map, or object with custom `forEach` method
  if (dirtyDatesArray && typeof dirtyDatesArray.forEach === 'function') {
    datesArray = dirtyDatesArray
    // If `dirtyDatesArray` is Array-like Object, convert to Array.
  } else if (typeof dirtyDatesArray === 'object' && dirtyDatesArray !== null) {
    datesArray = Array.prototype.slice.call(dirtyDatesArray)
  } else {
    // `dirtyDatesArray` is non-iterable, return Invalid Date
    return new Date(NaN)
  }

  let result: Date | undefined

  datesArray.forEach(function (dirtyDate: Date | number) {
    let currentDate = toDate(dirtyDate)

    if (
      result === undefined ||
      result > currentDate ||
      isNaN(currentDate.getDate())
    ) {
      result = currentDate
    }
  })

  return result || new Date(NaN)
}
