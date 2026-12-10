protected async _fetch(): Promise<Response> {
	for (const hook of this._options.hooks.beforeRequest) {
		// eslint-disable-next-line no-await-in-loop
		const result = await hook(this.request, (this._options as unknown) as NormalizedOptions);

		if (result instanceof Request) {
			this.request = result;
			break;
		}

		if (result instanceof Response) {
			return result;
		}
	}

	if (this._options.timeout === false) {
		return this._options.fetch(this.request.clone());
	}

	return timeout(this.request.clone(), this.abortController, this._options as TimeoutOptions);
}
