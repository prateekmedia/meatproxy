fn prefix(&self) -> Option<String> {
    if self.opts.case_insensitive {
        return None;
    }
    let (end, need_sep) = match self.tokens.last() {
        Some(&Token::ZeroOrMore) => {
            if self.opts.literal_separator {
                // If a trailing `*` can't match a `/`, then we can't
                // assume a match of the prefix corresponds to a match
                // of the overall pattern. e.g., `foo/*` with
                // `literal_separator` enabled matches `foo/bar` but not
                // `foo/bar/baz`, even though `foo/bar/baz` has a `foo/`
                // literal prefix.
                return None;
            }
            (self.tokens.len() - 1, false)
        }
        Some(&Token::RecursiveSuffix) => (self.tokens.len() - 1, true),
        _ => (self.tokens.len(), false),
    };
    let mut lit = String::new();
    for t in &self.tokens[0..end] {
        match *t {
            Token::Literal(c) => lit.push(c),
            _ => return None,
        }
    }
    if need_sep {
        lit.push('/');
    }
    if lit.is_empty() {
        None
    } else {
        Some(lit)
    }
}
