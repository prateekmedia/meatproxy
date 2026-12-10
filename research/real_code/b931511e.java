public ThreadPoolBulkheadConfig createThreadPoolBulkheadConfig(
    InstanceProperties instanceProperties,
    CompositeCustomizer<ThreadPoolBulkheadConfigCustomizer> compositeThreadPoolBulkheadCustomizer,
    String instanceName) {
    if (instanceProperties == null) {
        return buildDefaultConfig();
    } else if (StringUtils.isNotEmpty(instanceProperties.getBaseConfig())) {
        InstanceProperties baseProperties = configs.get(instanceProperties.getBaseConfig());
        if (baseProperties == null) {
            throw new ConfigurationNotFoundException(instanceProperties.getBaseConfig());
        }
        return buildThreadPoolConfigFromBaseConfig(baseProperties, instanceProperties,
            compositeThreadPoolBulkheadCustomizer, instanceName);
    } else if (configs.get(DEFAULT) != null) {
        return buildThreadPoolBulkheadConfig(ThreadPoolBulkheadConfig.from(buildDefaultConfig()), instanceProperties,
            compositeThreadPoolBulkheadCustomizer,
            instanceName);
    }
    return buildThreadPoolBulkheadConfig(ThreadPoolBulkheadConfig.custom(), instanceProperties,
        compositeThreadPoolBulkheadCustomizer, instanceName);
}
