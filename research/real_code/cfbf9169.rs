fn fill<R: io::Read>(&mut self, mut rdr: R) -> Result<bool, io::Error> {
    // If the binary detection heuristic tells us to quit once binary data
    // has been observed, then we no longer read new data and reach EOF
    // once the current buffer has been consumed.
    if self.config.binary.is_quit() && self.binary_byte_offset.is_some() {
        return Ok(!self.buffer().is_empty());
    }

    self.roll();
    assert_eq!(self.pos, 0);
    loop {
        self.ensure_capacity()?;
        let readlen = rdr.read(self.free_buffer().as_bytes_mut())?;
        if readlen == 0 {
            // We're only done reading for good once the caller has
            // consumed everything.
            self.last_lineterm = self.end;
            return Ok(!self.buffer().is_empty());
        }

        // Get a mutable view into the bytes we've just read. These are
        // the bytes that we do binary detection on, and also the bytes we
        // search to find the last line terminator. We need a mutable slice
        // in the case of binary conversion.
        let oldend = self.end;
        self.end += readlen;
        let newbytes = &mut self.buf[oldend..self.end];

        // Binary detection.
        match self.config.binary {
            BinaryDetection::None => {} // nothing to do
            BinaryDetection::Quit(byte) => {
                if let Some(i) = newbytes.find_byte(byte) {
                    self.end = oldend + i;
                    self.last_lineterm = self.end;
                    self.binary_byte_offset =
                        Some(self.absolute_byte_offset + self.end as u64);
                    // If the first byte in our buffer is a binary byte,
                    // then our buffer is empty and we should report as
                    // such to the caller.
                    return Ok(self.pos < self.end);
                }
            }
            BinaryDetection::Convert(byte) => {
                if let Some(i) =
                    replace_bytes(newbytes, byte, self.config.lineterm)
                {
                    // Record only the first binary offset.
                    if self.binary_byte_offset.is_none() {
                        self.binary_byte_offset = Some(
                            self.absolute_byte_offset
                                + (oldend + i) as u64,
                        );
                    }
                }
            }
        }

        // Update our `last_lineterm` positions if we read one.
        if let Some(i) = newbytes.rfind_byte(self.config.lineterm) {
            self.last_lineterm = oldend + i + 1;
            return Ok(true);
        }
        // At this point, if we couldn't find a line terminator, then we
        // don't have a complete line. Therefore, we try to read more!
    }
}
