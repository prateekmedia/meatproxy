init(api: PluginApi, options: InitOptions = {}): () => void {
  if (!api || typeof api.on !== 'function') {
    throw new TypeError('init: a valid api object with an `on` method is required')
  }

  if (this._initialized) {
    this.dispose()
  }

  this.api = api
  this.options = { enabled: true, ...options }
  this._disposers = []

  if (this.options.enabled) {
    for (const [event, handler] of Object.entries(this.options.events ?? {})) {
      if (typeof handler === 'function') {
        this._disposers.push(api.on(event, handler.bind(this)))
      }
    }
  }

  this._initialized = true
  api.log?.(`plugin initialized with ${this._disposers.length} handler(s)`)

  return () => this.dispose()
}
