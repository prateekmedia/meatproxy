applyPatches<T extends Objectish>(base: T, patches: Patch[]): T {
	// If a patch replaces the entire state, take that replacement as base
	// before applying patches
	let i: number
	for (i = patches.length - 1; i >= 0; i--) {
		const patch = patches[i]
		if (patch.path.length === 0 && patch.op === "replace") {
			base = patch.value
			break
		}
	}
	// If there was a patch that replaced the entire state, start from the
	// patch after that.
	if (i > -1) {
		patches = patches.slice(i + 1)
	}

	const applyPatchesImpl = getPlugin("Patches").applyPatches_
	if (isDraft(base)) {
		// N.B: never hits if some patch a replacement, patches are never drafts
		return applyPatchesImpl(base, patches)
	}
	// Otherwise, produce a copy of the base state.
	return this.produce(base, (draft: Drafted) =>
		applyPatchesImpl(draft, patches)
	)
}
