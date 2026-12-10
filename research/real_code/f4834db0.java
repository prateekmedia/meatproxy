public void publishMetrics(Retry retry) {
    String name = retry.getName();

    String successfulWithoutRetry = name(prefix, name, SUCCESSFUL_CALLS_WITHOUT_RETRY);
    String successfulWithRetry = name(prefix, name, SUCCESSFUL_CALLS_WITH_RETRY);
    String failedWithoutRetry = name(prefix, name, FAILED_CALLS_WITHOUT_RETRY);
    String failedWithRetry = name(prefix, name, FAILED_CALLS_WITH_RETRY);

    metricRegistry.register(successfulWithoutRetry,
        (Gauge<Long>) () -> retry.getMetrics().getNumberOfSuccessfulCallsWithoutRetryAttempt());
    metricRegistry.register(successfulWithRetry,
        (Gauge<Long>) () -> retry.getMetrics().getNumberOfSuccessfulCallsWithRetryAttempt());
    metricRegistry.register(failedWithoutRetry,
        (Gauge<Long>) () -> retry.getMetrics().getNumberOfFailedCallsWithoutRetryAttempt());
    metricRegistry.register(failedWithRetry,
        (Gauge<Long>) () -> retry.getMetrics().getNumberOfFailedCallsWithRetryAttempt());

    List<String> metricNames = Arrays
        .asList(successfulWithoutRetry, successfulWithRetry, failedWithoutRetry,
            failedWithRetry);
    metricsNameMap.put(name, new HashSet<>(metricNames));
}
