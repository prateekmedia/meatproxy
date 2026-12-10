def type_cast_value(self, ctx: "Context", value: t.Any) -> t.Any:
    if value is None:
        return () if self.multiple or self.nargs == -1 else None

    def check_iter(v: t.Any) -> t.Iterator[t.Any]:
        if isinstance(v, (str, bytes)):
            raise TypeError("expected an iterable, got a string")
        try:
            return iter(v)
        except TypeError:
            raise BadParameter(
                "Value must be an iterable.", ctx=ctx, param=self
            ) from None

    if self.nargs == 1 or self.type.is_composite:

        def convert(v: t.Any) -> t.Any:
            return self.type(v, param=self, ctx=ctx)

    elif self.nargs == -1:

        def convert(v: t.Any) -> t.Any:
            return tuple(self.type(x, self, ctx) for x in check_iter(v))

    else:

        def convert(v: t.Any) -> t.Any:
            if len(items) != self.nargs:
                raise BadParameter(
                    f"Takes {self.nargs} values but {len(items)} {noun} given.",
                )
            return tuple(self.type(x, self, ctx) for x in items)

    if self.multiple:
        return tuple(convert(v) for v in check_iter(value))

    return convert(value)
