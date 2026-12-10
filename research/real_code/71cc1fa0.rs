pub fn build(&self, dent: DirEntry) -> Option<Subject> {
    let subj =
        Subject { dent, strip_dot_prefix: self.config.strip_dot_prefix };
    if let Some(ignore_err) = subj.dent.error() {
        ignore_message!("{}", ignore_err);
    }
    // If this entry was explicitly provided by an end user, then we always
    // want to search it.
    if subj.is_explicit() {
        return Some(subj);
    }
    // At this point, we only want to search something if it's explicitly a
    // file. This omits symlinks. (If ripgrep was configured to follow
    // symlinks, then they have already been followed by the directory
    // traversal.)
    if subj.is_file() {
        return Some(subj);
    }
    // We got nothin. Emit a debug message, but only if this isn't a
    // directory. Otherwise, emitting messages for directories is just
    // noisy.
    if !subj.is_dir() {
        log::debug!(
            "ignoring {}: failed to pass subject filter: \
             file type: {:?}, metadata: {:?}",
            subj.dent.path().display(),
            subj.dent.file_type(),
            subj.dent.metadata()
        );
    }
    None
}
