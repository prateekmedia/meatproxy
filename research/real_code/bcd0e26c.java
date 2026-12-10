public static String rightPad(final String str, final int size, String padStr) {
    if (str == null) {
        return null;
    }
    if (isEmpty(padStr)) {
        padStr = SPACE;
    }
    final int padLen = padStr.length();
    final int strLen = str.length();
    final int pads = size - strLen;
    if (pads <= 0) {
        return str; // returns original String when possible
    }
    if (padLen == 1 && pads <= PAD_LIMIT) {
        return rightPad(str, size, padStr.charAt(0));
    }

    if (pads == padLen) {
        return str.concat(padStr);
    }
    if (pads < padLen) {
        return str.concat(padStr.substring(0, pads));
    }
    final char[] padding = new char[pads];
    final char[] padChars = padStr.toCharArray();
    for (int i = 0; i < pads; i++) {
        padding[i] = padChars[i % padLen];
    }
    return str.concat(new String(padding));
}
