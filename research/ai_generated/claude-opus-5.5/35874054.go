// DebugFlags prints, for every command in the tree, which flags it owns and
// whether each one is local or persistent. Intended for debugging only.
func (c *Command) DebugFlags() {
	c.Println("DebugFlags called on", c.Name())

	var walk func(*Command)
	walk = func(x *Command) {
		if x.HasFlags() || x.HasPersistentFlags() {
			c.Println(x.Name())
		}

		describe := func(f *flag.Flag, kind string) {
			line := fmt.Sprintf("  -%s, --%s [%s] %s", f.Shorthand, f.Name, f.DefValue, kind)
			if f.Shorthand == "" {
				line = fmt.Sprintf("  --%s [%s] %s", f.Name, f.DefValue, kind)
			}
			if f.NoOptDefVal != "" {
				line += fmt.Sprintf(" (no-arg default %q)", f.NoOptDefVal)
			}
			c.Println(line)
		}

		if x.HasFlags() {
			x.flags.VisitAll(func(f *flag.Flag) {
				if x.HasPersistentFlags() && x.persistentFlag(f.Name) != nil {
					describe(f, "[LP]")
				} else {
					describe(f, "[L]")
				}
			})
		}

		if x.HasPersistentFlags() {
			x.pflags.VisitAll(func(f *flag.Flag) {
				if x.HasFlags() && x.flags.Lookup(f.Name) != nil {
					return
				}
				describe(f, "[P]")
			})
		}

		c.Println(x.flagErrorBuf)

		for _, child := range x.commands {
			walk(child)
		}
	}

	walk(c)
}
