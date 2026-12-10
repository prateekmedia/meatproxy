public EqualsBuilder append(final Object lhs, final Object rhs) {
    if (!isEquals) {
        return this;
    }
    if (lhs == rhs) {
        return this;
    }
    if (lhs == null || rhs == null) {
        this.setEquals(false);
        return this;
    }
    final Class<?> lhsClass = lhs.getClass();
    if (lhsClass.isArray()) {
        // factor out array case in order to keep method small enough
        // to be inlined
        appendArray(lhs, rhs);
    } else // The simple case, not an array, just test the element
    if (testRecursive && !ClassUtils.isPrimitiveOrWrapper(lhsClass)) {
        reflectionAppend(lhs, rhs);
    } else {
        isEquals = lhs.equals(rhs);
    }
    return this;
}
