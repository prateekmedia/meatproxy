private _tryToStartAnother(): boolean {
  if (this._queue.size === 0) {
    // Nothing left to run; drop the interval timer and notify listeners.
    this._clearIntervalTimer()
    this.emit('empty')

    if (this._pendingCount === 0) {
      this.emit('idle')
    }

    return false
  }

  if (this._isPaused) {
    return false
  }

  const intervalWasPaused = this._isIntervalPaused()
  if (!this._doesIntervalAllowAnother || !this._doesConcurrentAllowAnother) {
    return false
  }

  const job = this._queue.dequeue()
  if (!job) {
    return false
  }

  this.emit('active')
  job()

  if (!intervalWasPaused) {
    this._initializeIntervalIfNeeded()
  }

  return true
}
