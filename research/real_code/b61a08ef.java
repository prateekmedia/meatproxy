public <T, F extends Future<T>> Callable<T> decorateFutureSupplier(Supplier<F> futureSupplier) {
    return () -> {
        Future<T> future = futureSupplier.get();
        try {
            T result = future.get(getTimeLimiterConfig().getTimeoutDuration().toMillis(),
                TimeUnit.MILLISECONDS);
            onSuccess();
            return result;
        } catch (TimeoutException e) {
            TimeoutException timeoutException = TimeLimiter.createdTimeoutExceptionWithName(name, e);
            onError(timeoutException);
            if (getTimeLimiterConfig().shouldCancelRunningFuture()) {
                future.cancel(true);
            }
            throw timeoutException;
        } catch (ExecutionException e) {
            Throwable t = e.getCause();
            if (t == null) {
                onError(e);
                throw e;
            }
            onError(t);
            if (t instanceof Error) {
                throw (Error) t;
            }
            throw (Exception) t;
        }
    };
}
