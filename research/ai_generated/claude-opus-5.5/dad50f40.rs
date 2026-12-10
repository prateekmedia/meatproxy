/// Returns a literal prefix of this pattern if the entire pattern matches
/// exactly when that prefix matches, i.e. the pattern is `<literal>**`
/// style with nothing else after the literal part.
fn prefix(&self) -> Option<String> {
    if self.opts.case_insensitive {
        return None;
    }

    let (end, need_sep) = match self.tokens.last() {
        None => return None,
        Some(&Token::ZeroOrMore) => {
            if self.opts.literal_separator {
                // `*` can't cross a separator, so the literal isn't sufficient.
                return None;
            }
            (self.tokens.len() - 1, false)
        }
        Some(&Token::RecursiveSuffix) => (self.tokens.len() - 1, true),
        _ => (self.tokens.len(), false),
    };

    let mut literal = String::new();
    for token in &self.tokens[..end] {
        match *token {
            Token::Literal(c) => literal.push(c),
            _ => return None,
        }
    }

    if need_sep {
        literal.push('/');
    }

    if literal.is_empty() {
        None
    } else {
        Some(literal)
    }
}
