/// Slow path for decimals that don't fit the fast parser. The integer digits
/// are already in `self.scratch`; this appends the fractional digits and
/// hands off to the exponent or final conversion.
#[cfg(feature = "float_roundtrip")]
#[cold]
fn parse_long_decimal(&mut self, positive: bool, integer_end: usize) -> Result<f64> {
    let mut at_least_one_digit = integer_end < self.scratch.len();

    while let c @ b'0'..=b'9' = tri!(self.peek_or_null()) {
        self.scratch.push(c);
        self.eat_char();
        at_least_one_digit = true;
    }

    if !at_least_one_digit {
        return match tri!(self.peek()) {
            Some(_) => Err(self.peek_error(ErrorCode::InvalidNumber)),
            None => Err(self.peek_error(ErrorCode::EofWhileParsingValue)),
        };
    }

    match tri!(self.peek_or_null()) {
        b'e' | b'E' => self.parse_long_exponent(positive, integer_end),
        _ => self.f64_long_from_parts(positive, integer_end, 0),
    }
}
