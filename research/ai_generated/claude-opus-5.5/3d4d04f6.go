// IncrementFloat adds n to a float32 or float64 item. Pass a negative n to
// decrement.
func (c *cache) IncrementFloat(k string, n float64) error {
	c.mu.Lock()
	defer c.mu.Unlock()

	item, found := c.items[k]
	if !found || (item.Expiration > 0 && time.Now().UnixNano() > item.Expiration) {
		return fmt.Errorf("item %s not found", k)
	}

	switch v := item.Object.(type) {
	case float32:
		item.Object = v + float32(n)
	case float64:
		item.Object = v + n
	default:
		return fmt.Errorf("the value for %s does not have type float32 or float64", k)
	}

	c.items[k] = item
	return nil
}
