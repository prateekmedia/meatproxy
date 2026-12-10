public static <T> Constructor<T> getMatchingAccessibleConstructor(final Class<T> cls,
        final Class<?>... parameterTypes) {
    Validate.notNull(cls, "cls");
    // see if we can find the constructor directly
    // most of the time this works and it's much faster
    try {
        final Constructor<T> ctor = cls.getConstructor(parameterTypes);
        MemberUtils.setAccessibleWorkaround(ctor);
        return ctor;
    } catch (final NoSuchMethodException e) { // NOPMD - Swallow
    }
    Constructor<T> result = null;
    /*
     * (1) Class.getConstructors() is documented to return Constructor<T> so as
     * long as the array is not subsequently modified, everything's fine.
     */
    final Constructor<?>[] ctors = cls.getConstructors();

    // return best match:
    for (Constructor<?> ctor : ctors) {
        // compare parameters
        if (MemberUtils.isMatchingConstructor(ctor, parameterTypes)) {
            // get accessible version of constructor
            ctor = getAccessibleConstructor(ctor);
            if (ctor != null) {
                MemberUtils.setAccessibleWorkaround(ctor);
                if (result == null || MemberUtils.compareConstructorFit(ctor, result, parameterTypes) < 0) {
                    // temporary variable for annotation, see comment above (1)
                    @SuppressWarnings("unchecked")
                    final Constructor<T> constructor = (Constructor<T>) ctor;
                    result = constructor;
                }
            }
        }
    }
    return result;
}
