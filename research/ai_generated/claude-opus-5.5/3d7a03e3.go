// EqualMatch succeeds only when the pattern matches the whole text, ignoring
// leading and trailing whitespace in the text.
func EqualMatch(caseSensitive bool, normalize bool, forward bool, text *util.Chars, pattern []rune, withPos bool, slab *util.Slab) (Result, *[]int) {
	if text == nil {
		return Result{-1, -1, 0}, nil
	}

	patternLen := len(pattern)
	if patternLen == 0 {
		return Result{-1, -1, 0}, nil
	}

	trimmedLen := 0
	textLen := text.Length()
	for trimmedLen < textLen && unicode.IsSpace(text.Get(trimmedLen)) {
		trimmedLen++
	}
	trailing := 0
	for trailing < textLen-trimmedLen && unicode.IsSpace(text.Get(textLen-1-trailing)) {
		trailing++
	}

	start := trimmedLen
	end := textLen - trailing
	if end-start != patternLen {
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

	var pos *[]int
	if withPos {
		positions := make([]int, 0, patternLen)
		for i := start; i < end; i++ {
			positions = append(positions, i)
		}
		pos = &positions
	}

	score := (scoreMatch+bonusBoundaryWhite)*patternLen +
		(bonusFirstCharMultiplier-1)*bonusBoundaryWhite

	return Result{start, end, score}, pos
}
