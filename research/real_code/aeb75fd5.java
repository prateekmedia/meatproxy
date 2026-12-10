private <T> ObjectConstructor<T> newDefaultConstructor(Class<? super T> rawType) {
  final Constructor<? super T> constructor;
  try {
    constructor = rawType.getDeclaredConstructor();
  } catch (NoSuchMethodException e) {
    return null;
  }

  final String exceptionMessage = ReflectionHelper.tryMakeAccessible(constructor);
  if (exceptionMessage != null) {
    /*
     * Create ObjectConstructor which throws exception.
     * This keeps backward compatibility (compared to returning `null` which
     * would then choose another way of creating object).
     * And it supports types which are only serialized but not deserialized
     * (compared to directly throwing exception here), e.g. when runtime type
     * of object is inaccessible, but compile-time type is accessible.
     */
    return new ObjectConstructor<T>() {
      @Override
      public T construct() {
        // New exception is created every time to avoid keeping reference
        // to exception with potentially long stack trace, causing a
        // memory leak
        throw new JsonIOException(exceptionMessage);
      }
    };
  }

  return new ObjectConstructor<T>() {
    @Override public T construct() {
      try {
        @SuppressWarnings("unchecked") // T is the same raw type as is requested
        T newInstance = (T) constructor.newInstance();
        return newInstance;
      } catch (InstantiationException e) {
        // TODO: JsonParseException ?
        throw new RuntimeException("Failed to invoke " + constructor + " with no args", e);
      } catch (InvocationTargetException e) {
        // TODO: don't wrap if cause is unchecked!
        // TODO: JsonParseException ?
        throw new RuntimeException("Failed to invoke " + constructor + " with no args",
            e.getTargetException());
      } catch (IllegalAccessException e) {
        throw new AssertionError(e);
      }
    }
  };
}
