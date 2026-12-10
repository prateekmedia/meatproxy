// LocalFlags returns the flags defined directly on this command, i.e. its
// own flags plus its own persistent flags, excluding anything inherited from
// parents.
func (c *Command) LocalFlags() *flag.FlagSet {
	c.mergePersistentFlags()

	if c.lflags == nil {
		c.lflags = flag.NewFlagSet(c.Name(), flag.ContinueOnError)
		if c.flagErrorBuf == nil {
			c.flagErrorBuf = new(bytes.Buffer)
		}
		c.lflags.SetOutput(c.flagErrorBuf)
	}
	c.lflags.SortFlags = c.Flags().SortFlags
	if c.globNormFunc != nil {
		c.lflags.SetNormalizeFunc(c.globNormFunc)
	}

	addToLocal := func(f *flag.Flag) {
		if c.lflags.Lookup(f.Name) != nil {
			return
		}
		// A flag that also lives in the parent's persistent set is inherited.
		if c.parentsPflags != nil && c.parentsPflags.Lookup(f.Name) != nil {
			return
		}
		c.lflags.AddFlag(f)
	}

	c.Flags().VisitAll(addToLocal)
	c.PersistentFlags().VisitAll(addToLocal)

	return c.lflags
}
