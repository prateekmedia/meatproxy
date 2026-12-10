protected async _fetch(): Promise<Response> {
  for (const hook of this._options.hooks.beforeRequest) {
    const result = await hook(this.request, this._options)

    if (result instanceof Request) {
      this.request = result
      break
    }

    if (result instanceof Response) {
      // A hook short-circuited the request with its own response.
      return result
    }
  }

  const nonRequestOptions = findUnknownOptions(this.request, this._options)
  const request = this._options.timeout === false
    ? this.request
    : this.request.clone()

  if (this._options.timeout === false) {
    return this._options.fetch(request, nonRequestOptions)
  }

  return timeout(request, nonRequestOptions, this.abortController, this._options)
}
