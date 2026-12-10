public Object invoke(MethodInvocation invocation) throws Throwable {
    TimeLimiter annotation = invocation.getMethod().getAnnotation(TimeLimiter.class);
    if (annotation == null) {
        annotation = invocation.getMethod().getDeclaringClass()
            .getAnnotation(TimeLimiter.class);
    }
    final RecoveryFunction<?> fallbackMethod = Optional
        .ofNullable(createRecoveryFunction(invocation, annotation.fallbackMethod()))
        .orElse(new DefaultRecoveryFunction<>());
    if (registry == null) {
        registry = TimeLimiterRegistry.ofDefaults();
    }
    io.github.resilience4j.timelimiter.TimeLimiter timeLimiter = registry.timeLimiter(annotation.name());
    Class<?> returnType = invocation.getMethod().getReturnType();
    if (Promise.class.isAssignableFrom(returnType)) {
        return invokeForPromise(invocation, fallbackMethod, timeLimiter);
    } else if (Flux.class.isAssignableFrom(returnType)) {
        return invokeForFlux(invocation, fallbackMethod, timeLimiter);
    } else if (Mono.class.isAssignableFrom(returnType)) {
        return invokeForMono(invocation, fallbackMethod, timeLimiter);
    } else if (CompletionStage.class.isAssignableFrom(returnType)) {
        return invokeForCompletionStage(invocation, fallbackMethod, timeLimiter);
    } else {
        throw new IllegalArgumentException(String.join(" ", returnType.getName(),
            invocation.getMethod().getName(),
            "has unsupported by @TimeLimiter return type.", "Promise, Mono, Flux, or CompletionStage expected."));
    }
}
