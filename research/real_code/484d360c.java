private State calculateNextState(final int permits, final long timeoutInNanos,
                                 final State activeState) {
    long cyclePeriodInNanos = activeState.config.getLimitRefreshPeriod().toNanos();
    int permissionsPerCycle = activeState.config.getLimitForPeriod();

    long currentNanos = currentNanoTime();
    long currentCycle = currentNanos / cyclePeriodInNanos;

    long nextCycle = activeState.activeCycle;
    int nextPermissions = activeState.activePermissions;
    if (nextCycle != currentCycle) {
        long elapsedCycles = currentCycle - nextCycle;
        long accumulatedPermissions = elapsedCycles * permissionsPerCycle;
        nextCycle = currentCycle;
        nextPermissions = (int) min(nextPermissions + accumulatedPermissions,
            permissionsPerCycle);
    }
    long nextNanosToWait = nanosToWaitForPermission(
        permits, cyclePeriodInNanos, permissionsPerCycle, nextPermissions, currentNanos,
        currentCycle
    );
    State nextState = reservePermissions(activeState.config, permits, timeoutInNanos, nextCycle,
        nextPermissions, nextNanosToWait);
    return nextState;
}
