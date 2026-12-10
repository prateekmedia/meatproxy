fn ignore_escape<'de, R>(read: &mut R) -> Result<()>
where
    R: ?Sized + Read<'de>,
{
    let ch = tri!(next_or_eof(read));

    match ch {
        b'"' | b'\\' | b'/' | b'b' | b'f' | b'n' | b'r' | b't' => {}
        b'u' => match tri!(read.decode_hex_escape()) {
            0xDC00..=0xDFFF => {
                return error(read, ErrorCode::LoneLeadingSurrogateInHexEscape);
            }

            // Non-BMP characters are encoded as a sequence of
            // two hex escapes, representing UTF-16 surrogates.
            n1 @ 0xD800..=0xDBFF => {
                if tri!(next_or_eof(read)) != b'\\' {
                    return error(read, ErrorCode::UnexpectedEndOfHexEscape);
                }
                if tri!(next_or_eof(read)) != b'u' {
                    return error(read, ErrorCode::UnexpectedEndOfHexEscape);
                }

                let n2 = tri!(read.decode_hex_escape());
                if n2 < 0xDC00 || n2 > 0xDFFF {
                    return error(read, ErrorCode::LoneLeadingSurrogateInHexEscape);
                }

                let n = (((n1 - 0xD800) as u32) << 10 | (n2 - 0xDC00) as u32) + 0x1_0000;
                if char::from_u32(n).is_none() {
                    return error(read, ErrorCode::InvalidUnicodeCodePoint);
                }
            }

            _ => {}
        },
        _ => {
            return error(read, ErrorCode::InvalidEscape);
        }
    }

    Ok(())
}
