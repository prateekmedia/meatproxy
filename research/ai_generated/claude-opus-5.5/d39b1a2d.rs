/// How long to buffer results before switching to streaming, so that short
/// searches can be sorted before printing.

fn spawn_receiver(
    config: &Arc<Config>,
    quit_flag: &Arc<AtomicBool>,
    interrupt_flag: &Arc<AtomicBool>,
    rx: Receiver<WorkerResult>,
) -> thread::JoinHandle<ExitCode> {
    fn flush_buffer<W: std::io::Write>(out: &mut W, buffer: &mut Vec<PathBuf>, config: &Config) {
        for path in buffer.drain(..) {
            print_entry(out, &path, config);
        }
    }


    const MAX_BUFFER_TIME: Duration = Duration::from_millis(100);
    const MAX_BUFFER_LENGTH: usize = 1000;
    let config = Arc::clone(config);
    let quit_flag = Arc::clone(quit_flag);
    let interrupt_flag = Arc::clone(interrupt_flag);

    thread::spawn(move || {
        let deadline = Instant::now() + MAX_BUFFER_TIME;
        let mut buffer: Vec<PathBuf> = Vec::new();
        let mut buffering = true;
        let mut num_results = 0usize;
        let mut exit_code = ExitCode::Success;

        let stdout = std::io::stdout();
        let mut out = stdout.lock();

        loop {
            if interrupt_flag.load(Ordering::Relaxed) {
                exit_code = ExitCode::KilledBySigint;
                break;
            }

            let timeout = if buffering {
                deadline.saturating_duration_since(Instant::now())
            } else {
                Duration::from_millis(100)
            };

            let result = match rx.recv_timeout(timeout) {
                Ok(result) => result,
                Err(RecvTimeoutError::Timeout) => {
                    if buffering {
                        flush_buffer(&mut out, &mut buffer, &config);
                        buffering = false;
                    }
                    continue;
                }
                Err(RecvTimeoutError::Disconnected) => break,
            };

            match result {
                WorkerResult::Entry(path) => {
                    num_results += 1;

                    if buffering {
                        buffer.push(path);
                        if buffer.len() > MAX_BUFFER_LENGTH {
                            flush_buffer(&mut out, &mut buffer, &config);
                            buffering = false;
                        }
                    } else {
                        print_entry(&mut out, &path, &config);
                    }

                    if config.max_results.map_or(false, |max| num_results >= max) {
                        quit_flag.store(true, Ordering::Relaxed);
                        break;
                    }
                }
                WorkerResult::Error(err) => {
                    if config.show_filesystem_errors {
                        print_error(err.to_string());
                    }
                }
            }
        }

        // Search finished (or was cut short) while still buffering: sort for
        // a stable, readable output.
        if buffering {
            buffer.sort();
        }
        flush_buffer(&mut out, &mut buffer, &config);

        exit_code
    })
}
