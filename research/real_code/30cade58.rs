fn parse_long_exponent(&mut self, positive: bool, integer_end: usize) -> Result<f64> {
    self.eat_char();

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

    let next = match tri!(self.next_char()) {
        Some(b) => b,
        None => {
            return Err(self.error(ErrorCode::EofWhileParsingValue));
        }
    };

    // Make sure a digit follows the exponent place.
    let mut exp = match next {
        c @ b'0'..=b'9' => (c - b'0') as i32,
        _ => {
            return Err(self.error(ErrorCode::InvalidNumber));
        }
    };

    while let c @ b'0'..=b'9' = tri!(self.peek_or_null()) {
        self.eat_char();
        let digit = (c - b'0') as i32;

        if overflow!(exp * 10 + digit, i32::max_value()) {
            let zero_significand = self.scratch.iter().all(|&digit| digit == b'0');
            return self.parse_exponent_overflow(positive, zero_significand, positive_exp);
        }

        exp = exp * 10 + digit;
    }

    let final_exp = if positive_exp { exp } else { -exp };

    self.f64_long_from_parts(positive, integer_end, final_exp)
}
