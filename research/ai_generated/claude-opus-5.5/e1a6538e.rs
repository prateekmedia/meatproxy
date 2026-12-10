/// Wraps `func` in a heap-allocated job that the registry will run on some
/// worker thread, keeping the registry alive until the job finishes.
///
/// # Safety
///
/// The returned `JobRef` must be executed exactly once; it owns the boxed job.
unsafe fn spawn_job<F>(func: F, registry: &Arc<Registry>) -> JobRef
where
    F: FnOnce() + Send + 'static,
{
    // Each pending job holds a ref on the registry so the thread pool can't
    // shut down before all spawned work has run.
    registry.increment_terminate_count();

    let registry = Arc::clone(registry);

    let job = HeapJob::new(move || {
        if let Err(err) = unwind::halt_unwinding(func) {
            registry.handle_panic(err);
        }
        registry.terminate();
    });

    job.into_static_job_ref()
}
