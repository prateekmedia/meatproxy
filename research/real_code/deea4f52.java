private int peekKeyword() throws IOException {
  // Figure out which keyword we're matching against by its first character.
  char c = buffer[pos];
  String keyword;
  String keywordUpper;
  int peeking;
  if (c == 't' || c == 'T') {
    keyword = "true";
    keywordUpper = "TRUE";
    peeking = PEEKED_TRUE;
  } else if (c == 'f' || c == 'F') {
    keyword = "false";
    keywordUpper = "FALSE";
    peeking = PEEKED_FALSE;
  } else if (c == 'n' || c == 'N') {
    keyword = "null";
    keywordUpper = "NULL";
    peeking = PEEKED_NULL;
  } else {
    return PEEKED_NONE;
  }

  // Confirm that chars [1..length) match the keyword.
  int length = keyword.length();
  for (int i = 1; i < length; i++) {
    if (pos + i >= limit && !fillBuffer(i + 1)) {
      return PEEKED_NONE;
    }
    c = buffer[pos + i];
    if (c != keyword.charAt(i) && c != keywordUpper.charAt(i)) {
      return PEEKED_NONE;
    }
  }

  if ((pos + length < limit || fillBuffer(length + 1))
      && isLiteral(buffer[pos + length])) {
    return PEEKED_NONE; // Don't match trues, falsey or nullsoft!
  }

  // We've found the keyword followed either by EOF or by a non-literal character.
  pos += length;
  return peeked = peeking;
}
