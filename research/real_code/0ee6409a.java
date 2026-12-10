private String getPath(boolean usePreviousPath) {
  StringBuilder result = new StringBuilder().append('$');
  for (int i = 0; i < stackSize; i++) {
    if (stack[i] instanceof JsonArray) {
      if (++i < stackSize && stack[i] instanceof Iterator) {
        int pathIndex = pathIndices[i];
        // If index is last path element it points to next array element; have to decrement
        // `- 1` covers case where iterator for next element is on stack
        // `- 2` covers case where peek() already pushed next element onto stack
        if (usePreviousPath && pathIndex > 0 && (i == stackSize - 1 || i == stackSize - 2)) {
          pathIndex--;
        }
        result.append('[').append(pathIndex).append(']');
      }
    } else if (stack[i] instanceof JsonObject) {
      if (++i < stackSize && stack[i] instanceof Iterator) {
        result.append('.');
        if (pathNames[i] != null) {
          result.append(pathNames[i]);
        }
      }
    }
  }
  return result.toString();
}
