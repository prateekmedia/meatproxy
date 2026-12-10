public HealthCount GetHealthCount_NeedsLock()
{
    ActualiseCurrentMetric_NeedsLock();

    int successes = 0;
    int failures = 0;
    foreach (var window in _windows)
    {
        successes += window.Successes;
        failures += window.Failures;
    }

    return new HealthCount
    {
        Successes = successes,
        Failures = failures,
        StartedAt = _windows.Peek().StartedAt
    };
}
