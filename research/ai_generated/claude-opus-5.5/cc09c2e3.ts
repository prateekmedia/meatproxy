export function forkJoin(...args: any[]): Observable<any> {
  function normalizeSources(args: any[]): { sources: any[]; keys: string[] | null } {
    if (args.length === 1) {
      const [first] = args
      if (Array.isArray(first)) {
        return { sources: first, keys: null }
      }
      if (first && typeof first === 'object' && Object.getPrototypeOf(first) === Object.prototype) {
        const keys = Object.keys(first)
        return { sources: keys.map((key) => first[key]), keys }
      }
    }
    return { sources: args, keys: null }
  }

  const resultSelector = popResultSelector(args)
  const { sources, keys } = normalizeSources(args)

  const result = new Observable<any>((subscriber) => {
    const { length } = sources
    if (length === 0) {
      subscriber.complete()
      return
    }

    const values = new Array(length)
    let remainingCompletions = length
    let remainingEmissions = length

    sources.forEach((input, index) => {
      let hasValue = false

      innerFrom(input).subscribe(
        createOperatorSubscriber(
          subscriber,
          (value) => {
            if (!hasValue) {
              hasValue = true
              remainingEmissions--
            }
            values[index] = value
          },
          () => remainingCompletions--,
          undefined,
          () => {
            const finished = remainingCompletions === 0 || !hasValue
            if (!finished) return

            // A source that completed without emitting means there is no
            // full set of values, so complete without emitting anything.
            if (remainingEmissions === 0) {
              subscriber.next(
                keys ? Object.fromEntries(keys.map((key, i) => [key, values[i]])) : values
              )
            }
            subscriber.complete()
          }
        )
      )
    })
  })

  return resultSelector ? result.pipe(mapOneOrManyArgs(resultSelector)) : result
}