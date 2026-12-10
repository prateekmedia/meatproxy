unsubscribe(): void {
  function collectErrors(err: unknown, into: unknown[]): void {
    if (err instanceof UnsubscriptionError) {
      into.push(...err.errors)
    } else {
      into.push(err)
    }
  }


  if (this.closed) {
    return
  }
  this.closed = true

  const errors: unknown[] = []

  const parents = this._parentage
  this._parentage = null
  if (parents) {
    const parentList = Array.isArray(parents) ? parents : [parents]
    for (const parent of parentList) {
      parent.remove(this)
    }
  }

  const initialTeardown = this.initialTeardown
  if (typeof initialTeardown === 'function') {
    try {
      initialTeardown()
    } catch (err) {
      collectErrors(err, errors)
    }
  }

  const finalizers = this._finalizers
  this._finalizers = null
  if (finalizers) {
    for (const finalizer of finalizers) {
      try {
        if (typeof finalizer === 'function') {
          finalizer()
        } else {
          finalizer.unsubscribe()
        }
      } catch (err) {
        collectErrors(err, errors)
      }
    }
  }

  if (errors.length > 0) {
    throw new UnsubscriptionError(errors)
  }
}
