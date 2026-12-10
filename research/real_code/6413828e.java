private void registerMetrics(
    MeterRegistry meterRegistry, ThreadPoolBulkhead bulkhead, List<Tag> customTags) {
    // Remove previous meters before register
    removeMetrics(meterRegistry, bulkhead.getName());

    Set<Meter.Id> idSet = new HashSet<>();
    idSet.add(Gauge.builder(names.getQueueDepthMetricName(), bulkhead,
        bh -> bh.getMetrics().getQueueDepth())
        .description("The queue depth")
        .tag(TagNames.NAME, bulkhead.getName())
        .tags(customTags)
        .register(meterRegistry).getId());
    idSet.add(Gauge.builder(names.getThreadPoolSizeMetricName(), bulkhead,
        bh -> bh.getMetrics().getThreadPoolSize())
        .description("The thread pool size")
        .tag(TagNames.NAME, bulkhead.getName())
        .tags(customTags)
        .register(meterRegistry).getId());

    idSet.add(Gauge.builder(names.getQueueCapacityMetricName(), bulkhead,
        bh -> bh.getMetrics().getQueueCapacity())
        .description("The queue capacity")
        .tag(TagNames.NAME, bulkhead.getName())
        .tags(customTags)
        .register(meterRegistry).getId());

    idSet.add(Gauge.builder(names.getMaxThreadPoolSizeMetricName(), bulkhead,
        bh -> bh.getMetrics().getMaximumThreadPoolSize())
        .description("The maximum thread pool size")
        .tag(TagNames.NAME, bulkhead.getName())
        .tags(customTags)
        .register(meterRegistry).getId());

    idSet.add(Gauge.builder(names.getCoreThreadPoolSizeMetricName(), bulkhead,
        bh -> bh.getMetrics().getCoreThreadPoolSize())
        .description("The core thread pool size")
        .tag(TagNames.NAME, bulkhead.getName())
        .tags(customTags)
        .register(meterRegistry).getId());

    idSet.add(Gauge.builder(names.getActiveThreadCountMetricName(), bulkhead,
        bh -> bh.getMetrics().getActiveThreadCount())
        .description("The number of active threads")
        .tag(TagNames.NAME, bulkhead.getName())
        .tags(customTags)
        .register(meterRegistry).getId());

    idSet.add(Gauge.builder(names.getAvailableThreadCountMetricName(), bulkhead,
        bh -> bh.getMetrics().getAvailableThreadCount())
        .description("The number of available threads")
        .tag(TagNames.NAME, bulkhead.getName())
        .tags(customTags)
        .register(meterRegistry).getId());

    meterIdMap.put(bulkhead.getName(), idSet);
}
