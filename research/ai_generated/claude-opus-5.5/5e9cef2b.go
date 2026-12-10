// isPathShadowedInFlatMap reports the first prefix of path that already holds
// a value in mi (a flat, dot-keyed map). An empty string means the path is
// not shadowed.
func (v *Loader) isPathShadowedInFlatMap(path []string, mi interface{}) string {
	var flat map[string]interface{}
	switch m := mi.(type) {
	case map[string]interface{}:
		flat = m
	case map[string]string:
		flat = make(map[string]interface{}, len(m))
		for k, val := range m {
			flat[k] = val
		}
	default:
		return ""
	}

	if len(path) == 0 || len(flat) == 0 {
		return ""
	}

	var prefix strings.Builder
	for i, segment := range path {
		if i > 0 {
			prefix.WriteString(v.keyDelim)
		}
		prefix.WriteString(segment)

		if _, ok := flat[prefix.String()]; ok {
			return prefix.String()
		}
	}

	return ""
}
