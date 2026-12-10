public execute(state: T, delay: number): any {
  if (this.closed) {
    return new Error('executing a cancelled action')
  }

  this.pending = false
  const error = this._execute(state, delay)

  if (error) {
    return error
  }

  if (this.pending === false && this.id != null) {
    // The action finished without rescheduling itself, so release its timer.
    // Recycling here can't happen inside `_execute`, because the work may
    // call `schedule` again and we'd lose the slot it wants to reuse.
    this.id = this.recycleAsyncId(this.scheduler, this.id, null)
  }
}
