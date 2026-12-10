public static void mergePropertiesIfAny(
    RateLimiterConfigurationProperties.InstanceProperties baseProperties,
    RateLimiterConfigurationProperties.InstanceProperties instanceProperties) {
    if (instanceProperties.getRegisterHealthIndicator() == null &&
        baseProperties.getRegisterHealthIndicator() != null) {
        instanceProperties.setRegisterHealthIndicator(baseProperties.getRegisterHealthIndicator());
    }
    if (instanceProperties.getAllowHealthIndicatorToFail() == null &&
        baseProperties.getAllowHealthIndicatorToFail() != null) {
        instanceProperties.setAllowHealthIndicatorToFail(baseProperties.getAllowHealthIndicatorToFail());
    }
    if (instanceProperties.getSubscribeForEvents() == null &&
        baseProperties.getSubscribeForEvents() != null) {
        instanceProperties.setSubscribeForEvents(baseProperties.getSubscribeForEvents());
    }
    if (instanceProperties.getEventConsumerBufferSize() == null &&
        baseProperties.getEventConsumerBufferSize() != null) {
        instanceProperties.setEventConsumerBufferSize(baseProperties.getEventConsumerBufferSize());
    }
}
