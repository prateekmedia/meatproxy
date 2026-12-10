pub fn multi_line_with_matcher<M: Matcher>(&self, matcher: M) -> bool {
    if !self.multi_line() {
        return false;
    }
    if let Some(line_term) = matcher.line_terminator() {
        if line_term == self.line_terminator() {
            return false;
        }
    }
    if let Some(non_matching) = matcher.non_matching_bytes() {
        // If the line terminator is CRLF, we don't actually need to care
        // whether the regex can match `\r` or not. Namely, a `\r` is
        // neither necessary nor sufficient to terminate a line. A `\n` is
        // always required.
        if non_matching.contains(self.line_terminator().as_byte()) {
            return false;
        }
    }
    true
}
