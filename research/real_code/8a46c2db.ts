connect(): Subscription {
  let connection = this._connection;
  if (!connection) {
    connection = this._connection = new Subscription();
    const subject = this.getSubject();
    connection.add(
      this.source.subscribe(
        new OperatorSubscriber(
          subject as any,
          undefined,
          () => {
            this._teardown();
            subject.complete();
          },
          (err) => {
            this._teardown();
            subject.error(err);
          },
          () => this._teardown()
        )
      )
    );

    if (connection.closed) {
      this._connection = null;
      connection = Subscription.EMPTY;
    }
  }
  return connection;
}
