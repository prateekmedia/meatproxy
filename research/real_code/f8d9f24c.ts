private _isIntervalPaused(): boolean {
	const now = Date.now();

	if (this._intervalId === undefined) {
		const delay = this._intervalEnd - now;
		if (delay < 0) {
			// Act as the interval was done
			// We don't need to resume it here because it will be resumed on line 160
			this._intervalCount = (this._carryoverConcurrencyCount) ? this._pendingCount : 0;
		} else {
			// Act as the interval is pending
			if (this._timeoutId === undefined) {
				this._timeoutId = setTimeout(
					() => {
						this._onResumeInterval();
					},
					delay,
				);
			}

			return true;
		}
	}

	return false;
}
