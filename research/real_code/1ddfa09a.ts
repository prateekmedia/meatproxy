public flush(): void {
  const { actions, maxFrames } = this;
  let error: any;
  let action: AsyncAction<any> | undefined;

  while ((action = actions[0]) && action.delay <= maxFrames) {
    actions.shift();
    this.frame = action.delay;

    if ((error = action.execute(action.state, action.delay))) {
      break;
    }
  }

  if (error) {
    while ((action = actions.shift())) {
      action.unsubscribe();
    }
    throw error;
  }
}
