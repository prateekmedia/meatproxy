public void onStart(StartEvent event) {
    Registry registry = event.getRegistry();
    Resilience4jConfig resilience4jConfig = registry.get(Resilience4jConfig.class);
    CircuitBreakerRegistry circuitBreakerRegistry = registry
        .get(CircuitBreakerRegistry.class);
    RateLimiterRegistry rateLimiterRegistry = registry.get(RateLimiterRegistry.class);
    RetryRegistry retryRegistry = registry.get(RetryRegistry.class);
    BulkheadRegistry bulkheadRegistry = registry.get(BulkheadRegistry.class);
    ThreadPoolBulkheadRegistry threadPoolBulkheadRegistry = registry
        .get(ThreadPoolBulkheadRegistry.class);

    // dropwizard metrics
    if (resilience4jConfig.isMetrics() && registry.maybeGet(MetricRegistry.class)
        .isPresent()) {
        MetricRegistry metricRegistry = registry.get(MetricRegistry.class);
        CircuitBreakerMetrics
            .ofCircuitBreakerRegistry(circuitBreakerRegistry, metricRegistry);
        RateLimiterMetrics.ofRateLimiterRegistry(rateLimiterRegistry, metricRegistry);
        RetryMetrics.ofRetryRegistry(retryRegistry, metricRegistry);
        BulkheadMetrics.ofBulkheadRegistry(bulkheadRegistry, metricRegistry);
        ThreadPoolBulkheadMetrics
            .ofBulkheadRegistry(threadPoolBulkheadRegistry, metricRegistry);
    }

    // prometheus
    if (resilience4jConfig.isPrometheus() && registry.maybeGet(CollectorRegistry.class)
        .isPresent()) {
        CollectorRegistry collectorRegistry = registry.get(CollectorRegistry.class);
        CircuitBreakerMetricsCollector circuitBreakerMetricsCollector = CircuitBreakerMetricsCollector
            .ofCircuitBreakerRegistry(circuitBreakerRegistry);
        RetryMetricsCollector retryMetricsCollector = RetryMetricsCollector
            .ofRetryRegistry(retryRegistry);
        RateLimiterMetricsCollector rateLimiterMetricsCollector = RateLimiterMetricsCollector
            .ofRateLimiterRegistry(rateLimiterRegistry);
        BulkheadMetricsCollector bulkheadMetricsCollector = BulkheadMetricsCollector
            .ofBulkheadRegistry(bulkheadRegistry);
        ThreadPoolBulkheadMetricsCollector threadPoolBulkheadMetricsCollector = ThreadPoolBulkheadMetricsCollector
            .ofBulkheadRegistry(threadPoolBulkheadRegistry);
        circuitBreakerMetricsCollector.register(collectorRegistry);
        retryMetricsCollector.register(collectorRegistry);
        rateLimiterMetricsCollector.register(collectorRegistry);
        bulkheadMetricsCollector.register(collectorRegistry);
        threadPoolBulkheadMetricsCollector.register(collectorRegistry);
    }
}
