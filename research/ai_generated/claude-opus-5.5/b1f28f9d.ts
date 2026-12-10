export function take<T>(count: number): MonoTypeOperatorFunction<T> {
  if (!(count > 0)) {
    return () => EMPTY
  }

  return operate((source, subscriber) => {
    let seen = 0

    source.subscribe(
      createOperatorSubscriber(subscriber, (value: T) => {
        seen += 1
        if (seen <= count) {
          subscriber.next(value)
          if (seen === count) {
            subscriber.complete()
          }
        }
      })
    )
  })
}
