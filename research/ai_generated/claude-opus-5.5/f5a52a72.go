// calculateScore scores an already-located match in text[sidx:eidx] using the
// same rules as the optimal (V2) algorithm, so results from the faster
// algorithms sort consistently with V2.
func calculateScore(caseSensitive bool, normalize bool, text *util.Chars, pattern []rune, sidx int, eidx int, withPos bool) (int, *[]int) {
	func max16(a, b int16) int16 {
		if a > b {
			return a
		}
		return b
	}

	var pos *[]int
	if withPos {
		positions := make([]int, 0, len(pattern))
		pos = &positions
	}

	patternIdx := 0
	score := 0
	inGap := false
	consecutive := 0
	firstBonus := int16(0)

	prevClass := initialCharClass
	if sidx > 0 {
		prevClass = charClassOf(text.Get(sidx - 1))
	}

	for idx := sidx; idx < eidx; idx++ {
		char := text.Get(idx)
		class := charClassOf(char)

		if !caseSensitive {
			if char >= 'A' && char <= 'Z' {
				char += 32
			} else if char > unicode.MaxASCII {
				char = unicode.To(unicode.LowerCase, char)
			}
		}
		if normalize {
			char = normalizeRune(char)
		}

		if patternIdx < len(pattern) && char == pattern[patternIdx] {
			if withPos {
				*pos = append(*pos, idx)
			}

			score += scoreMatch
			bonus := bonusMatrix[prevClass][class]

			if consecutive == 0 {
				firstBonus = bonus
			} else {
				// Within a consecutive chunk, keep the stronger boundary bonus.
				if bonus >= bonusBoundary && bonus > firstBonus {
					firstBonus = bonus
				}
				bonus = max16(max16(bonus, firstBonus), bonusConsecutive)
			}

			if patternIdx == 0 {
				score += int(bonus * bonusFirstCharMultiplier)
			} else {
				score += int(bonus)
			}

			inGap = false
			consecutive++
			patternIdx++
		} else {
			if inGap {
				score += scoreGapExtension
			} else {
				score += scoreGapStart
			}
			inGap = true
			consecutive = 0
			firstBonus = 0
		}

		prevClass = class
	}

	return score, pos
}
