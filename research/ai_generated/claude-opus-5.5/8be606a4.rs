/// Returns the next directory to descend into.
///
/// Returns `None` once all work is exhausted (or the walk was told to quit),
/// after which the worker should exit.
fn get_work(&mut self) -> Option<Work> {
    let mut idle = false;

    loop {
        if self.is_quit_now() {
            return None;
        }

        match self.recv() {
            Some(Message::Work(work)) => {
                if idle {
                    self.activate_worker();
                }
                return Some(work);
            }
            Some(Message::Quit) => {
                // Pass the quit message on so other sleeping workers wake up.
                self.send_quit();
                return None;
            }
            None => {
                if !idle {
                    idle = true;
                    // If this was the last busy worker, nothing will ever
                    // produce more work, so tell everyone to stop.
                    if self.deactivate_worker() == 0 {
                        self.send_quit();
                        return None;
                    }
                }

                // Avoid spinning hot while other workers are still busy.
                std::thread::sleep(std::time::Duration::from_millis(1));
            }
        }
    }
}
