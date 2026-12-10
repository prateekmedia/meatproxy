fn poll(&mut self) -> Result<(), ExitCode> {
    match self.recv() {
        Ok(WorkerResult::Entry(path)) => {
            if self.config.quiet {
                return Err(ExitCode::HasResults(true));
            }

            match self.mode {
                ReceiverMode::Buffering => {
                    self.buffer.push(path);
                    if self.buffer.len() > MAX_BUFFER_LENGTH {
                        self.stream()?;
                    }
                }
                ReceiverMode::Streaming => {
                    self.print(&path)?;
                    self.flush()?;
                }
            }

            self.num_results += 1;
            if let Some(max_results) = self.config.max_results {
                if self.num_results >= max_results {
                    return self.stop();
                }
            }
        }
        Ok(WorkerResult::Error(err)) => {
            if self.config.show_filesystem_errors {
                print_error(err.to_string());
            }
        }
        Err(RecvTimeoutError::Timeout) => {
            self.stream()?;
        }
        Err(RecvTimeoutError::Disconnected) => {
            return self.stop();
        }
    }

    Ok(())
}
