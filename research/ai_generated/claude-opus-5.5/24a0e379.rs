/// Parses a JSON escape sequence and discards the value. Assumes the
/// previous byte read was a backslash.
fn ignore_escape<'de, R>(read: &mut R) -> Result<()>
where
    R: ?Sized + Read<'de>,
{




    fn next_or_eof<'de, R>(read: &mut R) -> Result<u8>
    where
        R: ?Sized + Read<'de>,
    {
        match read.next()? {
            Some(b) => Ok(b),
            None => error(read, ErrorCode::EofWhileParsingString),
        }
    }

    fn error<'de, R, T>(read: &R, reason: ErrorCode) -> Result<T>
    where
        R: ?Sized + Read<'de>,
    {
        let position = read.position();
        Err(Error::syntax(reason, position.line, position.column))
    }


    let ch = next_or_eof(read)?;

    match ch {
        b'"' | b'\\' | b'/' | b'b' | b'f' | b'n' | b'r' | b't' => Ok(()),
        b'u' => {
            // Only validate that four hex digits follow. Surrogate pairing is
            // irrelevant here because the decoded value is thrown away.
            read.decode_hex_escape()?;
            Ok(())
        }
        _ => error(read, ErrorCode::InvalidEscape),
    }
}
