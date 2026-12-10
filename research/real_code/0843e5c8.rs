fn scan_decimal(&mut self, buf: &mut String) -> Result<()> {
    self.eat_char();
    buf.push('.');

    let mut at_least_one_digit = false;
    while let c @ b'0'..=b'9' = tri!(self.peek_or_null()) {
        self.eat_char();
        buf.push(c as char);
        at_least_one_digit = true;
    }

    if !at_least_one_digit {
        match tri!(self.peek()) {
            Some(_) => return Err(self.peek_error(ErrorCode::InvalidNumber)),
            None => return Err(self.peek_error(ErrorCode::EofWhileParsingValue)),
        }
    }

    match tri!(self.peek_or_null()) {
        e @ b'e' | e @ b'E' => self.scan_exponent(e as char, buf),
        _ => Ok(()),
    }
}
