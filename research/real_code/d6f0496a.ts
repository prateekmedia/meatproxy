private _tryToStartAnother(): boolean {
	if (this._queue.size === 0) {
		// We can clear the interval ("pause")
		// Because we can redo it later ("resume")
		if (this._intervalId) {
			clearInterval(this._intervalId);
		}

		this._intervalId = undefined;

		this._resolvePromises();

		return false;
	}

	if (!this._isPaused) {
		const canInitializeInterval = !this._isIntervalPaused();
		if (this._doesIntervalAllowAnother && this._doesConcurrentAllowAnother) {
			const job = this._queue.dequeue();
			if (!job) {
				return false;
			}

			this.emit('active');
			job();

			if (canInitializeInterval) {
				this._initializeIntervalIfNeeded();
			}

			return true;
		}
	}

	return false;
}
