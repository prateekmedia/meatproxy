// PrefixMatch succeeds when the text (after leading whitespace, unless the
// pattern itself starts with whitespace) begins with the pattern.
func PrefixMatch(caseSensitive bool, normalize bool, forward bool, text *util.Chars, pattern []rune, withPos bool, slab *util.Slab) (Result, *[]int) {
	if len(pattern) == 0 {
		return Result{0, 0, 0}, nil
	}
	if text == nil {
		return Result{-1, -1, 0}, nil
	}

	start := 0
	if !unicode.IsSpace(pattern[0]) {
		for start < text.Length() && unicode.IsSpace(text.Get(start)) {
			start++
		}
	}

	if text.Length()-start < len(pattern) {
		return Result{-1, -1, 0}, nil
	}

	for i, want := range pattern {
		got := text.Get(start + i)
		if !caseSensitive {
			got = unicode.ToLower(got)
		}
		if normalize {
			got = normalizeRune(got)
		}
		if got != want {
			return Result{-1, -1, 0}, nil
		}
	}

	end := start + len(pattern)
	score, pos := calculateScore(caseSensitive, normalize, text, pattern, start, end, withPos)
	return Result{start, end, score}, pos
}
