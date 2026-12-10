public double nextDouble() throws IOException {
  int p = peeked;
  if (p == PEEKED_NONE) {
    p = doPeek();
  }

  if (p == PEEKED_LONG) {
    peeked = PEEKED_NONE;
    pathIndices[stackSize - 1]++;
    return (double) peekedLong;
  }

  if (p == PEEKED_NUMBER) {
    peekedString = new String(buffer, pos, peekedNumberLength);
    pos += peekedNumberLength;
  } else if (p == PEEKED_SINGLE_QUOTED || p == PEEKED_DOUBLE_QUOTED) {
    peekedString = nextQuotedValue(p == PEEKED_SINGLE_QUOTED ? '\'' : '"');
  } else if (p == PEEKED_UNQUOTED) {
    peekedString = nextUnquotedValue();
  } else if (p != PEEKED_BUFFERED) {
    throw new IllegalStateException("Expected a double but was " + peek() + locationString());
  }

  peeked = PEEKED_BUFFERED;
  double result = Double.parseDouble(peekedString); // don't catch this NumberFormatException.
  if (!lenient && (Double.isNaN(result) || Double.isInfinite(result))) {
    throw new MalformedJsonException(
        "JSON forbids NaN and infinities: " + result + locationString());
  }
  peekedString = null;
  peeked = PEEKED_NONE;
  pathIndices[stackSize - 1]++;
  return result;
}
