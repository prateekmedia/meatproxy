// Increment adds n to a numeric item. Floats are incremented by float64(n).
func (c *cache) Increment(k string, n int64) error {
	c.mu.Lock()
	defer c.mu.Unlock()

	item, found := c.items[k]
	if !found || item.Expired() {
		return fmt.Errorf("item %s not found", k)
	}

	switch v := item.Object.(type) {
	case int:
		item.Object = v + int(n)
	case int8:
		item.Object = v + int8(n)
	case int16:
		item.Object = v + int16(n)
	case int32:
		item.Object = v + int32(n)
	case int64:
		item.Object = v + n
	case uint:
		item.Object = v + uint(n)
	case uintptr:
		item.Object = v + uintptr(n)
	case uint8:
		item.Object = v + uint8(n)
	case uint16:
		item.Object = v + uint16(n)
	case uint32:
		item.Object = v + uint32(n)
	case uint64:
		item.Object = v + uint64(n)
	case float32:
		item.Object = v + float32(n)
	case float64:
		item.Object = v + float64(n)
	default:
		return fmt.Errorf("the value for %s is not a number", k)
	}

	c.items[k] = item
	return nil
}
