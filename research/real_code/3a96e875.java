public Upstream<T> apply(Upstream<? extends T> upstream) throws Exception {
    return down -> {
        boolean permission = rateLimiter.acquirePermission();
        if (Thread.interrupted()) {
            throw new IllegalStateException("Thread was interrupted during permission wait");
        }
        if (!permission) {
            Throwable t = RequestNotPermitted.createRequestNotPermitted(rateLimiter);
            if (recoverer != null) {
                down.success(recoverer.apply(t));
            } else {
                down.error(t);
            }
        } else {
            upstream.connect(new Downstream<T>() {

                @Override
                public void success(T value) {
                    down.success(value);
                }

                @Override
                public void error(Throwable throwable) {
                    down.error(throwable);
                }

                @Override
                public void complete() {
                    down.complete();
                }
            });
        }
    };
}
