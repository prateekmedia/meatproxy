public String toProperString() {
    if (toProperString == null) {
        if (numerator == 0) {
            toProperString = "0";
        } else if (numerator == denominator) {
            toProperString = "1";
        } else if (numerator == -1 * denominator) {
            toProperString = "-1";
        } else if ((numerator > 0 ? -numerator : numerator) < -denominator) {
            // note that we do the magnitude comparison test above with
            // NEGATIVE (not positive) numbers, since negative numbers
            // have a larger range. otherwise numerator==Integer.MIN_VALUE
            // is handled incorrectly.
            final int properNumerator = getProperNumerator();
            if (properNumerator == 0) {
                toProperString = Integer.toString(getProperWhole());
            } else {
                toProperString = getProperWhole() + " " + properNumerator + "/" + getDenominator();
            }
        } else {
            toProperString = getNumerator() + "/" + getDenominator();
        }
    }
    return toProperString;
}
