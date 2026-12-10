pub fn matched_path_or_any_parents<P: AsRef<Path>>(
    &self,
    path: P,
    is_dir: bool,
) -> Match<&Glob> {
    if self.is_empty() {
        return Match::None;
    }
    let mut path = self.strip(path.as_ref());
    assert!(!path.has_root(), "path is expected to be under the root");

    match self.matched_stripped(path, is_dir) {
        Match::None => (), // walk up
        a_match => return a_match,
    }
    while let Some(parent) = path.parent() {
        match self.matched_stripped(parent, /* is_dir */ true) {
            Match::None => path = parent, // walk up
            a_match => return a_match,
        }
    }
    Match::None
}
