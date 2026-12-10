export function onErrorResumeNext<T, A extends readonly unknown[]>(
  ...sources: [[...ObservableInputTuple<A>]] | [...ObservableInputTuple<A>]
): OperatorFunction<T, T | A[number]> {
  const nextSources = argsOrArgArray(sources) as ObservableInputTuple<A>

  return (source) =>
    new Observable<T | A[number]>((subscriber) => {
      const queue = [source, ...nextSources]
      let index = 0

      const subscribeNext = (): void => {
        if (subscriber.closed) {
          return
        }

        if (index >= queue.length) {
          subscriber.complete()
          return
        }

        let current: Observable<T | A[number]>
        try {
          current = innerFrom(queue[index++])
        } catch {
          // An invalid input is treated like one that errored: skip it.
          subscribeNext()
          return
        }

        const innerSubscriber = createOperatorSubscriber(subscriber, undefined, noop, noop)
        current.subscribe(innerSubscriber)
        innerSubscriber.add(subscribeNext)
      }

      subscribeNext()
    })
}
