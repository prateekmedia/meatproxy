/// Parses the exponent of a number whose mantissa digits have already been
/// buffered in `self.scratch`. `integer_end` is the number of scratch bytes
/// that belong to the integer part.
#[cfg(feature = "float_roundtrip")]
fn parse_long_exponent(&mut self, positive: bool, integer_end: usize) -> Result<f64> {
    self.eat_char(); // 'e' or 'E'

    let positive_exp = match tri!(self.peek_or_null()) {
        b'+' => {
            self.eat_char();
            true
        }
        b'-' => {
            self.eat_char();
            false
        }
        _ => true,
    };

    let first = match tri!(self.next_char()) {
        Some(b) => b,
        None => return Err(self.error(ErrorCode::EofWhileParsingValue)),
    };

    // An exponent needs at least one digit.
    let mut exp = match first {
        c @ b'0'..=b'9' => i32::from(c - b'0'),
        _ => return Err(self.error(ErrorCode::InvalidNumber)),
    };

    while let c @ b'0'..=b'9' = tri!(self.peek_or_null()) {
        self.eat_char();
        let digit = i32::from(c - b'0');

        // Saturate instead of overflowing; such exponents are effectively
        // infinite or zero anyway.
        if exp >= i32::MAX / 10 {
            exp = i32::MAX;
            continue;
        }
        exp = exp * 10 + digit;
    }

    let final_exp = if positive_exp { exp } else { -exp };
    self.f64_long_from_parts(positive, integer_end, final_exp)
}
