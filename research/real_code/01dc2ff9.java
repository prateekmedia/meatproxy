public RetryRegistry get() {
    // build configs
    RetryConfigurationProperties RetryProperties = resilience4jConfig.getRetry();
    Map<String, RetryConfig> configs = RetryProperties.getConfigs()
        .entrySet().stream().collect(Collectors.toMap(Map.Entry::getKey,
            entry -> RetryProperties.createRetryConfig(entry.getValue(),
                new CompositeCustomizer<RetryConfigCustomizer>(Collections.emptyList()),
                entry.getKey())));
    RetryRegistry retryRegistry = RetryRegistry.of(configs);

    // build retries
    EndpointsConfig endpointsConfig = resilience4jConfig.getEndpoints();
    RetryProperties.getInstances().forEach((name, retryConfig) -> {
        io.github.resilience4j.retry.Retry retry =
            retryRegistry.retry(name, RetryProperties.createRetryConfig(retryConfig,
                new CompositeCustomizer<>(Collections.emptyList()), name));
        if (endpointsConfig.getRetry().isEnabled()) {
            retry.getEventPublisher().onEvent(eventConsumerRegistry
                .createEventConsumer(name,
                    retryConfig.getEventConsumerBufferSize() != null ? retryConfig
                        .getEventConsumerBufferSize() : 100));
        }
    });

    return retryRegistry;
}
