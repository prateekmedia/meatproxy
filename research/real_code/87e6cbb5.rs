fn basename_tokens(&self) -> Option<&[Token]> {
    if self.opts.case_insensitive {
        return None;
    }
    let start = match self.tokens.get(0) {
        Some(&Token::RecursivePrefix) => 1,
        _ => {
            // With nothing to gobble up the parent portion of a path,
            // we can't assume that matching on only the basename is
            // correct.
            return None;
        }
    };
    if self.tokens[start..].is_empty() {
        return None;
    }
    for t in &self.tokens[start..] {
        match *t {
            Token::Literal('/') => return None,
            Token::Literal(_) => {} // OK
            Token::Any | Token::ZeroOrMore => {
                if !self.opts.literal_separator {
                    // In this case, `*` and `?` can match a path
                    // separator, which means this could reach outside
                    // the basename.
                    return None;
                }
            }
            Token::RecursivePrefix
            | Token::RecursiveSuffix
            | Token::RecursiveZeroOrMore => {
                return None;
            }
            Token::Class { .. } | Token::Alternates(..) => {
                // We *could* be a little smarter here, but either one
                // of these is going to prevent our literal optimizations
                // anyway, so give up.
                return None;
            }
        }
    }
    Some(&self.tokens[start..])
}
