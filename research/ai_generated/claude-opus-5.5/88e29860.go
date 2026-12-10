// ParseRange parses an nth-expression such as "2", "-1", "3..", "..5" or
// "2..-2" and returns the corresponding Range. Index 0 is invalid.
func ParseRange(str *string) (Range, bool) {
	if str == nil {
		return Range{}, false
	}
	s := strings.TrimSpace(*str)
	if s == "" {
		return Range{}, false
	}

	if s == ".." {
		return Range{0, 0}, true
	}

	parseIndex := func(part string) (int, bool) {
		n, err := strconv.Atoi(part)
		if err != nil || n == 0 {
			return 0, false
		}
		return n, true
	}

	switch {
	case strings.HasPrefix(s, ".."):
		end, ok := parseIndex(s[2:])
		return Range{0, end}, ok

	case strings.HasSuffix(s, ".."):
		begin, ok := parseIndex(s[:len(s)-2])
		return Range{begin, 0}, ok

	case strings.Contains(s, ".."):
		parts := strings.SplitN(s, "..", 2)
		begin, ok1 := parseIndex(parts[0])
		end, ok2 := parseIndex(parts[1])
		if !ok1 || !ok2 {
			return Range{}, false
		}
		// Reject ranges that are empty by construction, e.g. "5..2" or "-1..-3".
		if begin > end && (begin > 0) == (end > 0) {
			return Range{}, false
		}
		return Range{begin, end}, true
	}

	n, ok := parseIndex(s)
	return Range{n, n}, ok
}
