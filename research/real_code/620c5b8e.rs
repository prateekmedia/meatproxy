fn matched_stripped<P: AsRef<Path>>(
    &self,
    path: P,
    is_dir: bool,
) -> Match<&Glob> {
    if self.is_empty() {
        return Match::None;
    }
    let path = path.as_ref();
    let _matches = self.matches.as_ref().unwrap().get_or_default();
    let mut matches = _matches.borrow_mut();
    let candidate = Candidate::new(path);
    self.set.matches_candidate_into(&candidate, &mut *matches);
    for &i in matches.iter().rev() {
        let glob = &self.globs[i];
        if !glob.is_only_dir() || is_dir {
            return if glob.is_whitelist() {
                Match::Whitelist(glob)
            } else {
                Match::Ignore(glob)
            };
        }
    }
    Match::None
}
