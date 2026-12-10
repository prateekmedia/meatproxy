public void execute(Chain chain) throws Exception {
    String prefix = chain.getRegistry().get(Resilience4jConfig.class).getEndpoints()
        .getBulkhead().getPath();
    chain.prefix(prefix, chain1 -> {
        chain1.get("events", ctx ->
            Promise.<BulkheadEventsEndpointResponse>async(d -> {
                BulkheadEventsEndpointResponse response = new BulkheadEventsEndpointResponse(
                    eventConsumerRegistry
                        .getAllEventConsumer()
                        .stream()
                        .flatMap(CircularEventConsumer::getBufferedEventsStream)
                        .sorted(Comparator.comparing(BulkheadEvent::getCreationTime))
                        .map(BulkheadEventDTOFactory::createBulkheadEventDTO)
                        .collect(Collectors.toList()));
                d.success(response);
            }).then(r -> ctx.render(Jackson.json(r)))
        );
        chain1.get("stream/events", ctx -> {
            Flux<BulkheadEvent> eventStreams = Flux.fromIterable(eventConsumerRegistry.getAllEventConsumer())
                .flatMap(BulkheadChain::getBufferedEvents);
            ctx.render(serverSentEvents(chain1, eventStreams));
        });
        chain1.get("events/:name", ctx -> {
                String bulkheadName = ctx.getPathTokens().get("name");
                Promise.<BulkheadEventsEndpointResponse>async(d -> {
                    BulkheadEventsEndpointResponse response = new BulkheadEventsEndpointResponse(
                        eventConsumerRegistry
                            .getEventConsumer(bulkheadName)
                            .getBufferedEventsStream()
                            .map(BulkheadEventDTOFactory::createBulkheadEventDTO)
                            .collect(Collectors.toList()));
                    d.success(response);
                }).then(r -> ctx.render(Jackson.json(r)));
            }
        );
        chain1.get("stream/events/:name", ctx -> {
            String bulkheadName = ctx.getPathTokens().get("name");
            Flux<BulkheadEvent> eventStreams = Flux.fromIterable(eventConsumerRegistry.getAllEventConsumer())
                .flatMap(BulkheadChain::getBufferedEvents)
                .filter(e -> e.getBulkheadName().equals(bulkheadName));
            ctx.render(serverSentEvents(chain1, eventStreams));
        });
        chain1.get("events/:name/:type", ctx -> {
                String bulkheadName = ctx.getPathTokens().get("name");
                String eventType = ctx.getPathTokens().get("type");
                Promise.<BulkheadEventsEndpointResponse>async(d -> {
                    BulkheadEventsEndpointResponse response = new BulkheadEventsEndpointResponse(
                        eventConsumerRegistry
                            .getEventConsumer(bulkheadName)
                            .getBufferedEventsStream()
                            .filter(event -> event.getEventType() == BulkheadEvent.Type
                                .valueOf(eventType.toUpperCase()))
                            .map(BulkheadEventDTOFactory::createBulkheadEventDTO)
                            .collect(Collectors.toList()));
                    d.success(response);
                }).then(r -> ctx.render(Jackson.json(r)));
            }
        );
        chain1.get("stream/events/:name/:type", ctx -> {
            String bulkheadName = ctx.getPathTokens().get("name");
            String eventType = ctx.getPathTokens().get("type");
            Flux<BulkheadEvent> eventStreams = Flux.fromIterable(eventConsumerRegistry.getAllEventConsumer())
                .flatMap(BulkheadChain::getBufferedEvents)
                .filter(e -> e.getBulkheadName().equals(bulkheadName))
                .filter(e -> e.getEventType().name().equals(eventType));
            ctx.render(serverSentEvents(chain1, eventStreams));
        });
    });
}
