def _unpack_args(
    args: t.Sequence[str], nargs_spec: t.Sequence[int]
) -> t.Tuple[t.Sequence[t.Union[str, t.Sequence[t.Optional[str]], None]], t.List[str]]:

    if len(star_positions) > 1:
        raise TypeError("Cannot have two nargs < 0")
    for n in spec:
        if n == 0 or n < -1:
            raise ValueError(f"Invalid nargs specification: {n!r}")

    def take(count: int, from_end: bool) -> t.Union[t.Optional[str], t.Tuple]:
        for _ in range(count):
            if not remaining:
                values.append(None)
            elif from_end:
                values.append(remaining.pop())
            else:
                values.append(remaining.popleft())
        if from_end:
            values.reverse()
        return values[0] if count == 1 else tuple(values)


    if star == len(spec):
        return tuple(head), list(remaining)

    # Fill the positions after the greedy slot from the right, so the slot
    # gets whatever is left in the middle.
    tail.reverse()

    remaining.clear()

    return tuple(head + [middle] + tail), []
