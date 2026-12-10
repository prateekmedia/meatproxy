fn parse_long_decimal(&mut self, positive: bool, integer_end: usize) -> Result<f64> {
    let mut at_least_one_digit = integer_end < self.scratch.len();
    while let c @ b'0'..=b'9' = tri!(self.peek_or_null()) {
        self.scratch.push(c);
        self.eat_char();
        at_least_one_digit = true;
    }

    if !at_least_one_digit {
        match tri!(self.peek()) {
            Some(_) => return Err(self.peek_error(ErrorCode::InvalidNumber)),
            None => return Err(self.peek_error(ErrorCode::EofWhileParsingValue)),
        }
    }

    match tri!(self.peek_or_null()) {
        b'e' | b'E' => self.parse_long_exponent(positive, integer_end),
        _ => self.f64_long_from_parts(positive, integer_end, 0),
    }
}
