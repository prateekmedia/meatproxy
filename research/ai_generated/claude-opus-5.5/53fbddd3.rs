/// Deserializes a JSON string (or array of byte values) as raw bytes.
///
/// The string's escapes are processed but the result is not checked for
/// valid UTF-8, so non-UTF-8 data round-trips as long as it was written as
/// escaped bytes.
fn deserialize_bytes<V>(self, visitor: V) -> Result<V::Value>
where
    V: de::Visitor<'de>,
{
    let peek = match tri!(self.parse_whitespace()) {
        Some(b) => b,
        None => return Err(self.peek_error(ErrorCode::EofWhileParsingValue)),
    };

    let value = match peek {
        b'"' => {
            self.eat_char();
            self.scratch.clear();
            match tri!(self.read.parse_str_raw(&mut self.scratch)) {
                Reference::Borrowed(b) => visitor.visit_borrowed_bytes(b),
                Reference::Copied(b) => visitor.visit_bytes(b),
            }
        }
        // Also accept `[1, 2, 3]` since that's how bytes are serialized by default.
        b'[' => self.deserialize_seq(visitor),
        _ => Err(self.peek_invalid_type(&visitor)),
    };

    value.map_err(|err| self.fix_position(err))
}
