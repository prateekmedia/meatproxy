partial(mask?: any) {
  const newShape: any = {};
  if (mask) {
    util.objectKeys(this.shape).map((key) => {
      if (util.objectKeys(mask).indexOf(key) === -1) {
        newShape[key] = this.shape[key];
      } else {
        newShape[key] = this.shape[key].optional();
      }
    });
    return new ZodObject({
      ...this._def,
      shape: () => newShape,
    }) as any;
  } else {
    for (const key in this.shape) {
      const fieldSchema = this.shape[key];
      newShape[key] = fieldSchema.optional();
    }
  }

  return new ZodObject({
    ...this._def,
    shape: () => newShape,
  }) as any;
}
