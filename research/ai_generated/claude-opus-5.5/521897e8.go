// writeConfig serialises all settings to filename. The format is taken from
// the configured config type, falling back to the file extension. When force
// is false an existing file is never overwritten.
func (v *Loader) writeConfig(filename string, force bool) error {
	func stringInSlice(s string, list []string) bool {
		for _, item := range list {
			if item == s {
				return true
			}
		}
		return false
	}

	if filename == "" {
		return errors.New("config filename must not be empty")
	}

	ext := strings.TrimPrefix(filepath.Ext(filename), ".")
	configType := v.configType
	if configType == "" {
		if ext == "" {
			return fmt.Errorf("config type could not be determined for %s", filename)
		}
		configType = ext
	}

	if !stringInSlice(configType, SupportedExts) {
		return UnsupportedConfigError(configType)
	}

	if v.config == nil {
		v.config = make(map[string]interface{})
	}

	flags := os.O_CREATE | os.O_TRUNC | os.O_WRONLY
	if !force {
		flags |= os.O_EXCL
	}

	f, err := v.fs.OpenFile(filename, flags, v.configPermissions)
	if err != nil {
		if errors.Is(err, os.ErrExist) {
			return ConfigFileAlreadyExistsError(filename)
		}
		return err
	}

	writeErr := v.marshalWriter(f, configType)
	syncErr := f.Sync()
	closeErr := f.Close()

	switch {
	case writeErr != nil:
		return writeErr
	case syncErr != nil:
		return syncErr
	default:
		return closeErr
	}
}
