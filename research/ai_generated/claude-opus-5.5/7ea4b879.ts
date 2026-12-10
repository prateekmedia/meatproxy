async add<TaskResultType>(
  fn: Task<TaskResultType>,
  options: Partial<EnqueueOptionsType> = {}
): Promise<TaskResultType> {
  function withTimeout<T>(promise: Promise<T>, ms: number, throwOnTimeout: boolean): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      const timer = setTimeout(() => {
        if (throwOnTimeout) {
          reject(new TimeoutError(`Task timed out after ${ms}ms`))
        } else {
          resolve(undefined as T)
        }
      }, ms)

      promise.then(
        (value) => {
          clearTimeout(timer)
          resolve(value)
        },
        (error) => {
          clearTimeout(timer)
          reject(error)
        }
      )
    })
  }

  function abortPromise(signal: AbortSignal): Promise<never> {
    return new Promise<never>((_resolve, reject) => {
      signal.addEventListener('abort', () => reject(signal.reason), { once: true })
    })
  }

  if (typeof fn !== 'function') {
    throw new TypeError(`Expected a function, got \`${typeof fn}\``)
  }

  const taskOptions = {
    timeout: this.timeout,
    throwOnTimeout: this._throwOnTimeout,
    ...options,
  }

  return new Promise<TaskResultType>((resolve, reject) => {
    const run = async (): Promise<void> => {
      this._pendingCount++
      this._intervalCount++

      try {
        taskOptions.signal?.throwIfAborted()

        let operation = Promise.resolve(fn({ signal: taskOptions.signal }))

        if (taskOptions.timeout) {
          operation = withTimeout(operation, taskOptions.timeout, taskOptions.throwOnTimeout)
        }

        if (taskOptions.signal) {
          operation = Promise.race([operation, abortPromise(taskOptions.signal)])
        }

        const result = await operation
        resolve(result)
        this.emit('completed', result)
      } catch (error: unknown) {
        reject(error)
        this.emit('error', error)
      } finally {
        this._next()
      }
    }

    this._queue.enqueue(run, taskOptions)
    this._tryToStartAnother()
    this.emit('add')
  })
}