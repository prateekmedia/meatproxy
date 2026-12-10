def close(self):
    """Cleanup and (if leave=False) close the progressbar."""
    if self.disable:
        return

    # Prevent multiple closures
    self.disable = True

    # decrement instance pos and remove from internal set
    pos = abs(self.pos)
    self._decr_instances(self)

    if self.last_print_t < self.start_t + self.delay:
        # haven't ever displayed; nothing to clear
        return

    # GUI mode
    if getattr(self, 'sp', None) is None:
        return

    # annoyingly, _supports_unicode isn't good enough
    def fp_write(s):
        self.fp.write(_unicode(s))

    try:
        fp_write('')
    except ValueError as e:
        if 'closed' in str(e):
            return
        raise  # pragma: no cover

    leave = pos == 0 if self.leave is None else self.leave

    with self._lock:
        if leave:
            # stats for overall rate (no weighted average)
            self._ema_dt = lambda: None
            self.display(pos=0)
            fp_write('\n')
        else:
            # clear previous display
            if self.display(msg='', pos=pos) and not pos:
                fp_write('\r')
