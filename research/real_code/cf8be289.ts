public execute(state: T, delay: number): any {
  if (this.closed) {
    return new Error('executing a cancelled action');
  }

  this.pending = false;
  const error = this._execute(state, delay);
  if (error) {
    return error;
  } else if (this.pending === false && this.id != null) {
    // Dequeue if the action didn't reschedule itself. Don't call
    // unsubscribe(), because the action could reschedule later.
    // For example:
    // ```
    // scheduler.schedule(function doWork(counter) {
    //   /* ... I'm a busy worker bee ... */
    //   var originalAction = this;
    //   /* wait 100ms before rescheduling the action */
    //   setTimeout(function () {
    //     originalAction.schedule(counter + 1);
    //   }, 100);
    // }, 1000);
    // ```
    this.id = this.recycleAsyncId(this.scheduler, this.id, null);
  }
}
