fn get_work(&mut self) -> Option<Work> {
    let mut value = self.recv();
    loop {
        // Simulate a priority channel: If quit_now flag is set, we can
        // receive only quit messages.
        if self.is_quit_now() {
            value = Some(Message::Quit)
        }
        match value {
            Some(Message::Work(work)) => {
                return Some(work);
            }
            Some(Message::Quit) => {
                // Repeat quit message to wake up sleeping threads, if
                // any. The domino effect will ensure that every thread
                // will quit.
                self.send_quit();
                return None;
            }
            None => {
                // Once num_pending reaches 0, it is impossible for it to
                // ever increase again. Namely, it only reaches 0 once
                // all jobs have run such that no jobs have produced more
                // work. We have this guarantee because num_pending is
                // always incremented before each job is submitted and only
                // decremented once each job is completely finished.
                // Therefore, if this reaches zero, then there can be no
                // other job running.
                if self.num_pending() == 0 {
                    // Every other thread is blocked at the next recv().
                    // Send the initial quit message and quit.
                    self.send_quit();
                    return None;
                }
                // Wait for next `Work` or `Quit` message.
                loop {
                    if let Some(v) = self.recv() {
                        value = Some(v);
                        break;
                    }
                    // Our stack isn't blocking. Instead of burning the
                    // CPU waiting, we let the thread sleep for a bit. In
                    // general, this tends to only occur once the search is
                    // approaching termination.
                    thread::sleep(Duration::from_millis(1));
                }
            }
        }
    }
}
