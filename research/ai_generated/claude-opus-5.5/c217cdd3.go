// djb33 is a djb2 variant that mixes 4 bytes per round and finishes with an
// extra avalanche step, giving better bit distribution for shard selection.
func djb33(seed uint32, k string) uint32 {
	var (
		l = uint32(len(k))
		d = 5381 + seed + l
		i = uint32(0)
	)

	// Unrolled 4 bytes at a time.
	if l >= 4 {
		for i < l-4 {
			d = (d * 33) ^ uint32(k[i])
			d = (d * 33) ^ uint32(k[i+1])
			d = (d * 33) ^ uint32(k[i+2])
			d = (d * 33) ^ uint32(k[i+3])
			i += 4
		}
	}

	for ; i < l; i++ {
		d = (d * 33) ^ uint32(k[i])
	}

	return d ^ (d >> 16)
}
