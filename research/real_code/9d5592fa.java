private static TimeLimiterConfig buildTimeLimiterConfig(
    TimeLimiterConfig.Builder builder, @Nullable InstanceProperties instanceProperties,
    CompositeCustomizer<TimeLimiterConfigCustomizer> compositeTimeLimiterCustomizer, String backendName) {

    if (instanceProperties == null) {
        return builder.build();
    }

    if (instanceProperties.getTimeoutDuration() != null) {
        builder.timeoutDuration(instanceProperties.getTimeoutDuration());
    }

    if (instanceProperties.getCancelRunningFuture() != null) {
        builder.cancelRunningFuture(instanceProperties.getCancelRunningFuture());
    }

    compositeTimeLimiterCustomizer.getCustomizer(backendName).ifPresent(
        timeLimiterConfigCustomizer -> timeLimiterConfigCustomizer.customize(builder));

    return builder.build();
}
