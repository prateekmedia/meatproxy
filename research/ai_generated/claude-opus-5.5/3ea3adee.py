def process_map(fn, *iterables, **tqdm_kwargs):
    if iterables and "chunksize" not in tqdm_kwargs:
        try:
            longest = min(len(it) for it in iterables)
        except TypeError:
            longest = 0
        if longest >= 1000:
            warnings.warn(
                "Iterable length > 1000 but `chunksize` is not set. "
                "This may seriously degrade multiprocess performance. "
                "Set `chunksize=1` or more.",
                RuntimeWarning,
            )

    tqdm_kwargs.setdefault("lock_name", "mp_lock")
    return _executor_map(ProcessPoolExecutor, fn, *iterables, **tqdm_kwargs)