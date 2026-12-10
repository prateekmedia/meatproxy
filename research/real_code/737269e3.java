public ThreadPoolBulkheadConfig buildThreadPoolBulkheadConfig(
    ThreadPoolBulkheadConfig.Builder builder, InstanceProperties properties,
    CompositeCustomizer<ThreadPoolBulkheadConfigCustomizer> compositeThreadPoolBulkheadCustomizer,
    String instanceName) {
    if (properties == null) {
        return ThreadPoolBulkheadConfig.custom().build();
    }

    if (properties.getQueueCapacity() >= 0) {
        builder.queueCapacity(properties.getQueueCapacity());
    }
    if (properties.getCoreThreadPoolSize() > 0) {
        builder.coreThreadPoolSize(properties.getCoreThreadPoolSize());
    }
    if (properties.getMaxThreadPoolSize() > 0) {
        builder.maxThreadPoolSize(properties.getMaxThreadPoolSize());
    }
    if (properties.getKeepAliveDuration() != null) {
        builder.keepAliveDuration(properties.getKeepAliveDuration());
    }
    if (properties.getWritableStackTraceEnabled() != null) {
        builder.writableStackTraceEnabled(properties.getWritableStackTraceEnabled());
    }
    if(properties.getContextPropagators() != null){
        builder.contextPropagator(properties.getContextPropagators());
    }
    compositeThreadPoolBulkheadCustomizer.getCustomizer(instanceName).ifPresent(
        threadPoolBulkheadConfigCustomizer -> threadPoolBulkheadConfigCustomizer
            .customize(builder));
    return builder.build();
}
