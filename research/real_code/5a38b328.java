public long reservePermission(final int permits) {
    long timeoutInNanos = state.get().config.getTimeoutDuration().toNanos();
    State modifiedState = updateStateWithBackOff(permits, timeoutInNanos);

    boolean canAcquireImmediately = modifiedState.nanosToWait <= 0;
    if (canAcquireImmediately) {
        publishRateLimiterAcquisitionEvent(true, permits);
        return 0;
    }

    boolean canAcquireInTime = timeoutInNanos >= modifiedState.nanosToWait;
    if (canAcquireInTime) {
        publishRateLimiterAcquisitionEvent(true, permits);
        return modifiedState.nanosToWait;
    }

    publishRateLimiterAcquisitionEvent(false, permits);
    return -1;
}
