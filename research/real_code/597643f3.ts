toObservable(): Observable<T> {
  const { kind, value, error } = this;
  // Select the observable to return by `kind`
  const result =
    kind === 'N'
      ? // Next kind. Return an observable of that value.
        of(value!)
      : //
      kind === 'E'
      ? // Error kind. Return an observable that emits the error.
        throwError(() => error)
      : //
      kind === 'C'
      ? // Completion kind. Kind is "C", return an observable that just completes.
        EMPTY
      : // Unknown kind, return falsy, so we error below.
        0;
  if (!result) {
    // TODO: consider removing this check. The only way to cause this would be to
    // use the Notification constructor directly in a way that is not type-safe.
    // and direct use of the Notification constructor is deprecated.
    throw new TypeError(`Unexpected notification kind ${kind}`);
  }
  return result;
}
