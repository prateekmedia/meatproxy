fn suffix(&self) -> Option<(String, bool)> {
    if self.opts.case_insensitive {
        return None;
    }
    let mut lit = String::new();
    let (start, entire) = match self.tokens.get(0) {
        Some(&Token::RecursivePrefix) => {
            // We only care if this follows a path component if the next
            // token is a literal.
            if let Some(&Token::Literal(_)) = self.tokens.get(1) {
                lit.push('/');
                (1, true)
            } else {
                (1, false)
            }
        }
        _ => (0, false),
    };
    let start = match self.tokens.get(start) {
        Some(&Token::ZeroOrMore) => {
            // If literal_separator is enabled, then a `*` can't
            // necessarily match everything, so reporting a suffix match
            // as a match of the pattern would be a false positive.
            if self.opts.literal_separator {
                return None;
            }
            start + 1
        }
        _ => start,
    };
    for t in &self.tokens[start..] {
        match *t {
            Token::Literal(c) => lit.push(c),
            _ => return None,
        }
    }
    if lit.is_empty() || lit == "/" {
        None
    } else {
        Some((lit, entire))
    }
}
