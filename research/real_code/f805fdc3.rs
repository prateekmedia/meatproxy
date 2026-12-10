fn f64_long_from_parts(
    &mut self,
    positive: bool,
    integer_end: usize,
    exponent: i32,
) -> Result<f64> {
    let integer = &self.scratch[..integer_end];
    let fraction = &self.scratch[integer_end..];

    let f = if self.single_precision {
        lexical::parse_truncated_float::<f32>(integer, fraction, exponent) as f64
    } else {
        lexical::parse_truncated_float::<f64>(integer, fraction, exponent)
    };

    if f.is_infinite() {
        Err(self.error(ErrorCode::NumberOutOfRange))
    } else {
        Ok(if positive { f } else { -f })
    }
}
