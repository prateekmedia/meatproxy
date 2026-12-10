export function sequenceEqual<T>(
  compareTo: Observable<T>,
  comparator: (a: T, b: T) => boolean = (a, b) => a === b
): OperatorFunction<T, boolean> {
  return operate((source, subscriber) => {
    const sourceState: SequenceState<T> = { buffer: [], complete: false }
    const compareState: SequenceState<T> = { buffer: [], complete: false }

    const emit = (isEqual: boolean) => {
      subscriber.next(isEqual)
      subscriber.complete()
    }

    const subscribeTo = (self: SequenceState<T>, other: SequenceState<T>) => {
      return createOperatorSubscriber(
        subscriber,
        (value: T) => {
          if (other.buffer.length === 0) {
            // The other side has already finished, so any extra value means
            // the sequences differ in length.
            if (other.complete) {
              emit(false)
            } else {
              self.buffer.push(value)
            }
            return
          }

          if (!comparator(value, other.buffer.shift()!)) {
            emit(false)
          }
        },
        () => {
          self.complete = true
          if (other.complete) {
            emit(other.buffer.length === 0)
          } else if (self.buffer.length > 0) {
            // We're done but still holding values the other side never matched.
            emit(false)
          }
        }
      )
    }

    source.subscribe(subscribeTo(sourceState, compareState))
    innerFrom(compareTo).subscribe(subscribeTo(compareState, sourceState))
  })
}
