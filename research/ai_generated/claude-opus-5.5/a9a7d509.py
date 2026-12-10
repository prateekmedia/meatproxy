def _executor_map(PoolExecutor, fn, *iterables, **tqdm_kwargs):
    from contextlib import contextmanager

    @contextmanager
    def _ensure_lock(tqdm_class, lock_name=""):
        old_lock = getattr(tqdm_class, "_lock", None)
        lock = old_lock or tqdm_class.get_lock()
        if lock_name:
            lock = getattr(lock, lock_name, lock)
        tqdm_class.set_lock(lock)
        try:
            yield lock
        finally:
            if old_lock is None:
                del tqdm_class._lock
            else:
                tqdm_class._lock = old_lock

    kwargs = tqdm_kwargs.copy()

    if "total" not in kwargs:
        try:
            kwargs["total"] = min(len(it) for it in iterables) if iterables else 0
        except TypeError:
            pass

    tqdm_class = kwargs.pop("tqdm_class", None)
    if tqdm_class is None:
        from tqdm.auto import tqdm as tqdm_class

    max_workers = kwargs.pop("max_workers", min(32, (os.cpu_count() or 1) + 4))
    chunksize = kwargs.pop("chunksize", 1)
    lock_name = kwargs.pop("lock_name", "")

    with _ensure_lock(tqdm_class, lock_name=lock_name) as lock:
        initializer = tqdm_class.set_lock
        with PoolExecutor(
            max_workers=max_workers, initializer=initializer, initargs=(lock,)
        ) as executor:
            results = executor.map(fn, *iterables, chunksize=chunksize)
            return list(tqdm_class(results, **kwargs))