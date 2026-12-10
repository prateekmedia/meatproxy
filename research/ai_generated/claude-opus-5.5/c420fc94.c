/* Create a new sds string holding initlen bytes from init. A NULL init
 * zero-fills the buffer; SDS_NOINIT leaves it uninitialized. The result is
 * always NUL-terminated but binary safe. */
sds sdsnewlen(const void *init, size_t initlen) {
    char type = sdsReqType(initlen);

    /* Empty strings are usually created to be appended to, and type 8 has
     * the most headroom-per-byte for growth. */
    if (type == SDS_TYPE_5 && initlen == 0) type = SDS_TYPE_8;

    int hdrlen = sdsHdrSize(type);
    size_t total = hdrlen + initlen + 1;

    /* Detect size_t overflow in the allocation size. */
    if (total <= initlen) return NULL;

    void *sh = s_malloc(total);
    if (sh == NULL) return NULL;

    if (init == SDS_NOINIT)
        init = NULL;
    else if (init == NULL)
        memset(sh, 0, total);

    sds s = (char *)sh + hdrlen;
    unsigned char *fp = ((unsigned char *)s) - 1;

    switch (type) {
    case SDS_TYPE_5:
        *fp = type | (initlen << SDS_TYPE_BITS);
        break;
    case SDS_TYPE_8: {
        SDS_HDR_VAR(8, s);
        sh->len = initlen;
        sh->alloc = initlen;
        *fp = type;
        break;
    }
    case SDS_TYPE_16: {
        SDS_HDR_VAR(16, s);
        sh->len = initlen;
        sh->alloc = initlen;
        *fp = type;
        break;
    }
    case SDS_TYPE_32: {
        SDS_HDR_VAR(32, s);
        sh->len = initlen;
        sh->alloc = initlen;
        *fp = type;
        break;
    }
    case SDS_TYPE_64: {
        SDS_HDR_VAR(64, s);
        sh->len = initlen;
        sh->alloc = initlen;
        *fp = type;
        break;
    }
    }

    if (initlen && init) memcpy(s, init, initlen);
    s[initlen] = '\0';
    return s;
}
