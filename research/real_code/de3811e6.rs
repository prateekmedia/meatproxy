pub fn visit(mut self, builder: &mut dyn ParallelVisitorBuilder<'_>) {
    let threads = self.threads();
    let stack = Arc::new(Mutex::new(vec![]));
    {
        let mut stack = stack.lock().unwrap();
        let mut visitor = builder.build();
        let mut paths = Vec::new().into_iter();
        std::mem::swap(&mut paths, &mut self.paths);
        // Send the initial set of root paths to the pool of workers. Note
        // that we only send directories. For files, we send to them the
        // callback directly.
        for path in paths {
            let (dent, root_device) = if path == Path::new("-") {
                (DirEntry::new_stdin(), None)
            } else {
                let root_device = if !self.same_file_system {
                    None
                } else {
                    match device_num(&path) {
                        Ok(root_device) => Some(root_device),
                        Err(err) => {
                            let err = Error::Io(err).with_path(path);
                            if visitor.visit(Err(err)).is_quit() {
                                return;
                            }
                            continue;
                        }
                    }
                };
                match DirEntryRaw::from_path(0, path, false) {
                    Ok(dent) => {
                        (DirEntry::new_raw(dent, None), root_device)
                    }
                    Err(err) => {
                        if visitor.visit(Err(err)).is_quit() {
                            return;
                        }
                        continue;
                    }
                }
            };
            stack.push(Message::Work(Work {
                dent: dent,
                ignore: self.ig_root.clone(),
                root_device: root_device,
            }));
        }
        // ... but there's no need to start workers if we don't need them.
        if stack.is_empty() {
            return;
        }
    }
