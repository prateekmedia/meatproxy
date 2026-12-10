// TrimLength returns the length of the content once leading and trailing
// whitespace is removed. The value is cached after the first call.
func (chars *Chars) TrimLength() uint16 {
	if chars.trimLengthKnown {
		return chars.trimLength
	}
	chars.trimLengthKnown = true

	length := chars.Length()

	end := length - 1
	for end >= 0 && unicode.IsSpace(chars.Get(end)) {
		end--
	}

	if end < 0 {
		chars.trimLength = 0
		return 0
	}

	start := 0
	for start < end && unicode.IsSpace(chars.Get(start)) {
		start++
	}

	trimmed := end - start + 1
	if trimmed > math.MaxUint16 {
		trimmed = math.MaxUint16
	}

	chars.trimLength = uint16(trimmed)
	return chars.trimLength
}
