protected void handleRecovery(Downstream<? super T> down, Throwable throwable) {
    try {
        if (recoverer != null) {
            T result = recoverer.apply(throwable);
            if (result instanceof Promise) {
                ((Promise) result)
                    .onError((t) -> down.error((Throwable) t))
                    .then((r) -> down.success((T) r));
            } else {
                down.success(result);
            }
        } else {
            down.error(throwable);
        }
    } catch (Exception ex) {
        down.error(ex);
    }
}
