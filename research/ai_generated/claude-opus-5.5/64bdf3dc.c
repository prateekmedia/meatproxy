/* Append a quoted, escaped representation of p[0..len) to s. Non-printable
 * bytes become C-style escapes (\n, \r, ...) or \xHH. */
sds sdscatrepr(sds s, const char *p, size_t len) {
    s = sdscatlen(s, "\"", 1);

    for (size_t i = 0; i < len; i++) {
        unsigned char c = (unsigned char)p[i];

        switch (c) {
        case '\\':
        case '"':
            s = sdscatprintf(s, "\\%c", c);
            break;
        case '\n': s = sdscatlen(s, "\\n", 2); break;
        case '\r': s = sdscatlen(s, "\\r", 2); break;
        case '\t': s = sdscatlen(s, "\\t", 2); break;
        case '\a': s = sdscatlen(s, "\\a", 2); break;
        case '\b': s = sdscatlen(s, "\\b", 2); break;
        default:
            if (isprint(c))
                s = sdscatlen(s, (const char *)&c, 1);
            else
                s = sdscatprintf(s, "\\x%02x", c);
            break;
        }
    }

    return sdscatlen(s, "\"", 1);
}
