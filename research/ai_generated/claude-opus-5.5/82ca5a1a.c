/* Like sdscatprintf() but takes a va_list. */
sds sdscatvprintf(sds s, const char *fmt, va_list ap) {
    char staticbuf[1024];
    char *buf = staticbuf;
    size_t buflen = strlen(fmt) * 2;
    va_list cpy;
    int needed;

    /* Try the stack buffer first; most formatted strings are short. */
    if (buflen > sizeof(staticbuf)) {
        buf = s_malloc(buflen);
        if (buf == NULL) return NULL;
    } else {
        buflen = sizeof(staticbuf);
    }

    va_copy(cpy, ap);
    needed = vsnprintf(buf, buflen, fmt, cpy);
    va_end(cpy);

    if (needed < 0) {
        if (buf != staticbuf) s_free(buf);
        return NULL;
    }

    if ((size_t)needed >= buflen) {
        if (buf != staticbuf) s_free(buf);
        buflen = (size_t)needed + 1;
        buf = s_malloc(buflen);
        if (buf == NULL) return NULL;

        va_copy(cpy, ap);
        needed = vsnprintf(buf, buflen, fmt, cpy);
        va_end(cpy);

        if (needed < 0) {
            s_free(buf);
            return NULL;
        }
    }

    s = sdscatlen(s, buf, (size_t)needed);
    if (buf != staticbuf) s_free(buf);
    return s;
}
