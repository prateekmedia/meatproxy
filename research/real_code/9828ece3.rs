pub(crate) fn open(
    &self,
    file: &File,
    path: Option<&Path>,
) -> Option<Mmap> {
    if !self.is_enabled() {
        return None;
    }
    if !cfg!(target_pointer_width = "64") {
        // For 32-bit systems, it looks like mmap will succeed even if it
        // can't address the entire file. This seems to happen at least on
        // Windows, even though it uses to work prior to ripgrep 13. The
        // only Windows-related change in ripgrep 13, AFAIK, was statically
        // linking vcruntime. So maybe that's related? But I'm not sure.
        //
        // See: https://github.com/BurntSushi/ripgrep/issues/1911
        return None;
    }
    if cfg!(target_os = "macos") {
        // I guess memory maps on macOS aren't great. Should re-evaluate.
        return None;
    }
    // SAFETY: This is acceptable because the only way `MmapChoiceImpl` can
    // be `Auto` is if the caller invoked the `auto` constructor, which
    // is itself not safe. Thus, this is a propagation of the caller's
    // assertion that using memory maps is safe.
    match unsafe { Mmap::map(file) } {
        Ok(mmap) => Some(mmap),
        Err(err) => {
            if let Some(path) = path {
                log::debug!(
                    "{}: failed to open memory map: {}",
                    path.display(),
                    err
                );
            } else {
                log::debug!("failed to open memory map: {}", err);
            }
            None
        }
    }
}
