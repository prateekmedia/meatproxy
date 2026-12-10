private static <T extends Throwable> T throwableOf(final Throwable throwable, final Class<T> type, int fromIndex, final boolean subclass) {
    if (throwable == null || type == null) {
        return null;
    }
    if (fromIndex < 0) {
        fromIndex = 0;
    }
    final Throwable[] throwables = getThrowables(throwable);
    if (fromIndex >= throwables.length) {
        return null;
    }
    if (subclass) {
        for (int i = fromIndex; i < throwables.length; i++) {
            if (type.isAssignableFrom(throwables[i].getClass())) {
                return type.cast(throwables[i]);
            }
        }
    } else {
        for (int i = fromIndex; i < throwables.length; i++) {
            if (type.equals(throwables[i].getClass())) {
                return type.cast(throwables[i]);
            }
        }
    }
    return null;
}
