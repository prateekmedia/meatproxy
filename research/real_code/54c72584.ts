unsubscribe(): void {
  let errors: any[] | undefined;

  if (!this.closed) {
    this.closed = true;

    // Remove this from it's parents.
    const { _parentage } = this;
    if (_parentage) {
      this._parentage = null;
      if (Array.isArray(_parentage)) {
        for (const parent of _parentage) {
          parent.remove(this);
        }
      } else {
        _parentage.remove(this);
      }
    }

    const { initialTeardown } = this;
    if (isFunction(initialTeardown)) {
      try {
        initialTeardown();
      } catch (e) {
        errors = e instanceof UnsubscriptionError ? e.errors : [e];
      }
    }

    const { _teardowns } = this;
    if (_teardowns) {
      this._teardowns = null;
      for (const teardown of _teardowns) {
        try {
          execTeardown(teardown);
        } catch (err) {
          errors = errors ?? [];
          if (err instanceof UnsubscriptionError) {
            errors = [...errors, ...err.errors];
          } else {
            errors.push(err);
          }
        }
      }
    }

    if (errors) {
      throw new UnsubscriptionError(errors);
    }
  }
}
