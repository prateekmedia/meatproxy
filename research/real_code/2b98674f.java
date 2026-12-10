public List<MetricFamilySamples> collect() {
    GaugeMetricFamily availablePermissionsFamily = new GaugeMetricFamily(
        names.getAvailablePermissionsMetricName(),
        "The number of available permissions",
        LabelNames.NAME
    );
    GaugeMetricFamily waitingThreadsFamily = new GaugeMetricFamily(
        names.getWaitingThreadsMetricName(),
        "The number of waiting threads",
        LabelNames.NAME
    );

    for (RateLimiter rateLimiter : rateLimiterRegistry.getAllRateLimiters()) {
        List<String> nameLabel = singletonList(rateLimiter.getName());
        availablePermissionsFamily
            .addMetric(nameLabel, rateLimiter.getMetrics().getAvailablePermissions());
        waitingThreadsFamily
            .addMetric(nameLabel, rateLimiter.getMetrics().getNumberOfWaitingThreads());
    }

    return asList(availablePermissionsFamily, waitingThreadsFamily);
}
