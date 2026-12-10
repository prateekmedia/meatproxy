protected _calculateRetryDelay(error: unknown) {
	this._retryCount++;

	if (this._retryCount < this._options.retry.limit && !(error instanceof TimeoutError)) {
		if (error instanceof HTTPError) {
			if (!this._options.retry.statusCodes.includes(error.response.status)) {
				return 0;
			}

			const retryAfter = error.response.headers.get('Retry-After');
			if (retryAfter && this._options.retry.afterStatusCodes.includes(error.response.status)) {
				let after = Number(retryAfter);
				if (Number.isNaN(after)) {
					after = Date.parse(retryAfter) - Date.now();
				} else {
					after *= 1000;
				}

				if (typeof this._options.retry.maxRetryAfter !== 'undefined' && after > this._options.retry.maxRetryAfter) {
					return 0;
				}

				return after;
			}

			if (error.response.status === 413) {
				return 0;
			}
		}

		const BACKOFF_FACTOR = 0.3;
		return BACKOFF_FACTOR * (2 ** (this._retryCount - 1)) * 1000;
	}

	return 0;
}
