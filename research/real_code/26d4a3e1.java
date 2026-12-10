private CompletionStage<?> executeCompletionStage(MethodInvocation invocation,
    CompletionStage<?> stage, io.github.resilience4j.retry.Retry.Context context,
    RecoveryFunction<?> recoveryFunction) {
    final CompletableFuture promise = new CompletableFuture();
    stage.whenComplete((v, t) -> {
        if (t != null) {
            try {
                context.onError((Exception) t);
                CompletionStage next = (CompletionStage) invocation.proceed();
                CompletableFuture temp = executeCompletionStage(invocation, next, context,
                    recoveryFunction).toCompletableFuture();
                promise.complete(temp.join());
            } catch (Throwable t2) {
                completeFailedFuture(t2, recoveryFunction, promise);
            }
        } else {
            context.onComplete();
            promise.complete(v);
        }
    });
    return promise;
}
