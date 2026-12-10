export function repeat<T>(countOrConfig?: number | RepeatConfig): MonoTypeOperatorFunction<T> {
  let count = Infinity
  let delay: RepeatConfig['delay']

  if (countOrConfig != null) {
    if (typeof countOrConfig === 'object') {
      ;({ count = Infinity, delay } = countOrConfig)
    } else {
      count = countOrConfig
    }
  }

  if (count <= 0) {
    return () => EMPTY
  }

  return operate((source, subscriber) => {
    let completions = 0
    let sourceSub: Subscription | null = null

    const resubscribeAfterDelay = () => {
      sourceSub?.unsubscribe()
      sourceSub = null

      if (delay == null) {
        subscribeToSource()
        return
      }

      const notifier =
        typeof delay === 'number' ? timer(delay) : innerFrom(delay(completions))

      const notifierSubscriber = createOperatorSubscriber(subscriber, () => {
        notifierSubscriber.unsubscribe()
        subscribeToSource()
      })
      notifier.subscribe(notifierSubscriber)
    }

    const subscribeToSource = () => {
      let syncUnsub = false

      sourceSub = source.subscribe(
        createOperatorSubscriber(subscriber, undefined, () => {
          completions += 1
          if (completions >= count) {
            subscriber.complete()
          } else if (sourceSub) {
            resubscribeAfterDelay()
          } else {
            // Completed synchronously before `subscribe` returned.
            syncUnsub = true
          }
        })
      )

      if (syncUnsub) {
        resubscribeAfterDelay()
      }
    }

    subscribeToSource()
  })
}
