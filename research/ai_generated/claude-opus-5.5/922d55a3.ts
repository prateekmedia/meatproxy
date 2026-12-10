export function raceInit<T>(sources: ObservableInput<T>[]) {
  return (subscriber: Subscriber<T>) => {
    const candidates = sources ?? []
    let subscriptions: Subscription[] | null = []

    for (let i = 0; subscriptions && !subscriber.closed && i < candidates.length; i++) {
      const index = i
      const subscription = innerFrom(candidates[index]).subscribe(
        createOperatorSubscriber(subscriber, (value: T) => {
          if (subscriptions) {
            // First emission wins: tear down every other contender.
            for (let s = 0; s < subscriptions.length; s++) {
              if (s !== index) {
                subscriptions[s].unsubscribe()
              }
            }
            subscriptions = null
          }
          subscriber.next(value)
        })
      )

      subscriptions?.push(subscription)
    }
  }
}
