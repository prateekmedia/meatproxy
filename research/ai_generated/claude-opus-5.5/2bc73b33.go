// flattenAndMergeMap walks m recursively and writes every leaf into shadow
// under its full dotted (lower-cased) key. Existing keys in shadow are
// overwritten.
func flattenAndMergeMap(shadow map[string]interface{}, m map[string]interface{}, prefix string) map[string]interface{} {
	const keyDelimiter = "."

	stringKeyedMap := func(m map[interface{}]interface{}) map[string]interface{} {
		out := make(map[string]interface{}, len(m))
		for k, v := range m {
			if s, ok := k.(string); ok {
				out[s] = v
			}
		}
		return out
	}

	if shadow == nil {
		shadow = make(map[string]interface{})
	}
	if m == nil {
		return shadow
	}

	if prefix != "" {
		prefix += keyDelimiter
	}

	for key, value := range m {
		fullKey := strings.ToLower(prefix + key)

		var nested map[string]interface{}
		switch v := value.(type) {
		case map[string]interface{}:
			nested = v
		case map[interface{}]interface{}:
			nested = stringKeyedMap(v)
		default:
			shadow[fullKey] = value
			continue
		}

		shadow = flattenAndMergeMap(shadow, nested, fullKey)
	}

	return shadow
}