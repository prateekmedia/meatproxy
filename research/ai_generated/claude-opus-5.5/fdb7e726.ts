function animationFramesFactory(timestampProvider?: TimestampProvider) {
  return new Observable<{ timestamp: number; elapsed: number }>((subscriber) => {
    const provider = timestampProvider || performanceTimestampProvider
    const start = provider.now()
    let frameId: number | undefined

    const onFrame = (frameTimestamp: DOMHighResTimeStamp) => {
      // Use the browser-supplied timestamp unless the caller asked for a
      // specific clock.
      const timestamp = timestampProvider ? provider.now() : frameTimestamp
      subscriber.next({ timestamp, elapsed: timestamp - start })

      if (!subscriber.closed) {
        frameId = animationFrameProvider.requestAnimationFrame(onFrame)
      }
    }

    frameId = animationFrameProvider.requestAnimationFrame(onFrame)

    return () => {
      if (frameId !== undefined) {
        animationFrameProvider.cancelAnimationFrame(frameId)
      }
    }
  })
}
