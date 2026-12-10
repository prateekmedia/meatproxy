public static RetryEventDTO createRetryEventDTO(RetryEvent event) {
    switch (event.getEventType()) {
        case ERROR:
            RetryOnErrorEvent onErrorEvent = (RetryOnErrorEvent) event;
            return newRetryEventDTOBuilder(onErrorEvent)
                .throwable(onErrorEvent.getLastThrowable())
                .numberOfAttempts(onErrorEvent.getNumberOfRetryAttempts())
                .build();
        case SUCCESS:
            RetryOnSuccessEvent onSuccessEvent = (RetryOnSuccessEvent) event;
            return newRetryEventDTOBuilder(onSuccessEvent)
                .numberOfAttempts(onSuccessEvent.getNumberOfRetryAttempts())
                .throwable(onSuccessEvent.getLastThrowable())
                .build();
        case RETRY:
            RetryOnRetryEvent onStateTransitionEvent = (RetryOnRetryEvent) event;
            return newRetryEventDTOBuilder(onStateTransitionEvent)
                .throwable(onStateTransitionEvent.getLastThrowable())
                .numberOfAttempts(onStateTransitionEvent.getNumberOfRetryAttempts())
                .build();
        case IGNORED_ERROR:
            RetryOnIgnoredErrorEvent onIgnoredErrorEvent = (RetryOnIgnoredErrorEvent) event;
            return newRetryEventDTOBuilder(onIgnoredErrorEvent)
                .throwable(onIgnoredErrorEvent.getLastThrowable())
                .build();
        default:
            throw new IllegalArgumentException("Invalid event");
    }
}
