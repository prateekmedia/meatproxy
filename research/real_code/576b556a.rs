pub fn spawn_fifo<BODY>(&self, body: BODY)
where
    BODY: FnOnce(&ScopeFifo<'scope>) + Send + 'scope,
{
    self.base.increment();
    unsafe {
        let job_ref = Box::new(HeapJob::new(move || {
            self.base.execute_job(move || body(self))
        }))
        .as_job_ref();

        // If we're in the pool, use our scope's private fifo for this thread to execute
        // in a locally-FIFO order.  Otherwise, just use the pool's global injector.
        match self.base.registry.current_thread() {
            Some(worker) => {
                let fifo = &self.fifos[worker.index()];
                worker.push(fifo.push(job_ref));
            }
            None => self.base.registry.inject(&[job_ref]),
        }
    }
}
