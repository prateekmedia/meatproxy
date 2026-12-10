strict(message?: errorUtil.ErrMessage): ZodObject<T, "strict", Catchall> {
  errorUtil.errToObj;
  return new ZodObject({
    ...this._def,
    unknownKeys: "strict",
    ...(message !== undefined
      ? {
          errorMap: (issue, ctx) => {
            const defaultError =
              this._def.errorMap?.(issue, ctx).message ?? ctx.defaultError;
            if (issue.code === "unrecognized_keys")
              return {
                message: errorUtil.errToObj(message).message ?? defaultError,
              };
            return {
              message: defaultError,
            };
          },
        }
      : {}),
  }) as any;
}
