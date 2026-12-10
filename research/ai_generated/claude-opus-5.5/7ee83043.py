def refresh(self, nolock=False, lock_args=None):
    if self.disable:
        return False

    if nolock:
        self.display()
        return True

    if lock_args:
        if not self._lock.acquire(*lock_args):
            return False
    else:
        self._lock.acquire()

    try:
        self.display()
    finally:
        self._lock.release()
    return True
