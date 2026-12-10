get(state, prop) {
	if (prop === DRAFT_STATE) return state

	const source = latest(state)
	if (!has(source, prop)) {
		// non-existing or non-own property...
		return readPropFromProto(state, source, prop)
	}
	const value = source[prop]
	if (state.finalized_ || !isDraftable(value)) {
		return value
	}
	// Check for existing draft in modified state.
	// Assigned values are never drafted. This catches any drafts we created, too.
	if (value === peek(state.base_, prop)) {
		prepareCopy(state)
		return (state.copy_![prop as any] = createProxy(
			state.scope_.immer_,
			value,
			state
		))
	}
	return value
},
