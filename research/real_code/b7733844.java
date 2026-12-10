private List<BulkheadEvent> getBulkheadEvent(String bulkheadName) {
    CircularEventConsumer<BulkheadEvent> eventConsumer = eventConsumerRegistry
        .getEventConsumer(bulkheadName);
    if (eventConsumer == null) {
        CircularEventConsumer<BulkheadEvent> threadPoolEventConsumer = eventConsumerRegistry
            .getEventConsumer(
                String.join("-", ThreadPoolBulkhead.class.getSimpleName(), bulkheadName));
        if (threadPoolEventConsumer != null) {
            return threadPoolEventConsumer.getBufferedEventsStream()
                .filter(event -> event.getBulkheadName().equals(bulkheadName))
                .collect(Collectors.toList());
        } else {
            return Collections.emptyList();
        }
    } else {
        return eventConsumer.getBufferedEventsStream()
            .filter(event -> event.getBulkheadName().equals(bulkheadName))
            .collect(Collectors.toList());
    }
}
