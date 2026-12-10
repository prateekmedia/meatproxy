public <T, F extends CompletionStage<T>> Supplier<CompletionStage<T>> decorateCompletionStage(
    ScheduledExecutorService scheduler, Supplier<F> supplier) {

    return () -> {
        CompletableFuture<T> future = supplier.get().toCompletableFuture();
        ScheduledFuture<?> timeoutFuture =
            Timeout
                .of(future, scheduler, name, getTimeLimiterConfig().getTimeoutDuration().toMillis(),
                    TimeUnit.MILLISECONDS);

        return future.whenComplete((result, throwable) -> {
            // complete
            if (result != null) {
                if (!timeoutFuture.isDone()) {
                    timeoutFuture.cancel(false);
                }
                onSuccess();
            }

            // exceptionally
            if (throwable != null) {
                if (throwable instanceof CompletionException) {
                    Throwable cause = throwable.getCause();
                    onError(cause);
                } else if (throwable instanceof ExecutionException) {
                    Throwable cause = throwable.getCause();
                    if (cause == null) {
                        onError(throwable);
                    } else {
                        onError(cause);
                    }
                } else {
                    onError(throwable);
                }
            }
        });
    };
}
