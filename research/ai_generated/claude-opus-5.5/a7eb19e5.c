uv_handle_type uv_guess_handle(uv_file file) {
  HANDLE handle;
  DWORD mode;

  if (file < 0)
    return UV_UNKNOWN_HANDLE;

  handle = uv__get_osfhandle(file);
  if (handle == INVALID_HANDLE_VALUE)
    return UV_UNKNOWN_HANDLE;

  switch (GetFileType(handle)) {
    case FILE_TYPE_CHAR:
      /* Only a console answers GetConsoleMode; other char devices (e.g. NUL)
       * are treated as files. */
      if (GetConsoleMode(handle, &mode))
        return UV_TTY;
      return UV_FILE;

    case FILE_TYPE_PIPE:
      return UV_NAMED_PIPE;

    case FILE_TYPE_DISK:
      return UV_FILE;

    default:
      return UV_UNKNOWN_HANDLE;
  }
}
