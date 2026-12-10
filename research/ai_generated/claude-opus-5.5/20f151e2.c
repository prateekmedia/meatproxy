/* Parse exactly four hex digits. Returns 0 on any invalid digit, which
 * callers treat as an error since U+0000 is rejected separately. */
static unsigned parse_hex4(const unsigned char * const input)
{
    unsigned int h = 0;
    size_t i;

    for (i = 0; i < 4; i++)
    {
        unsigned char c = input[i];
        unsigned int digit;

        if (c >= '0' && c <= '9')
        {
            digit = (unsigned int)(c - '0');
        }
        else if (c >= 'A' && c <= 'F')
        {
            digit = (unsigned int)(c - 'A' + 10);
        }
        else if (c >= 'a' && c <= 'f')
        {
            digit = (unsigned int)(c - 'a' + 10);
        }
        else
        {
            return 0;
        }

        h = (h << 4) | digit;
    }

    return h;
}
