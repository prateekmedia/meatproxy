// getConfigManager builds a crypt ConfigManager for the given remote
// provider, using encryption when a secret keyring is configured.
func getConfigManager(rp config.RemoteProvider) (crypt.ConfigManager, error) {
	if rp == nil {
		return nil, errors.New("remote provider is nil")
	}

	endpoints := strings.Split(rp.Endpoint(), ";")
	if len(endpoints) == 0 || endpoints[0] == "" {
		return nil, errors.New("remote provider endpoint is empty")
	}

	var newPlain func([]string) (crypt.ConfigManager, error)
	var newSecure func([]string, *bytes.Buffer) (crypt.ConfigManager, error)

	switch rp.Provider() {
	case "etcd":
		newPlain, newSecure = crypt.NewStandardEtcdConfigManager, crypt.NewEtcdConfigManager
	case "etcd3":
		newPlain, newSecure = crypt.NewStandardEtcdV3ConfigManager, crypt.NewEtcdV3ConfigManager
	case "consul":
		newPlain, newSecure = crypt.NewStandardConsulConfigManager, crypt.NewConsulConfigManager
	case "firestore":
		newPlain, newSecure = crypt.NewStandardFirestoreConfigManager, crypt.NewFirestoreConfigManager
	default:
		return nil, fmt.Errorf("unsupported remote provider %q", rp.Provider())
	}

	if rp.SecretKeyring() == "" {
		return newPlain(endpoints)
	}

	keyring, err := os.ReadFile(rp.SecretKeyring())
	if err != nil {
		return nil, fmt.Errorf("reading secret keyring: %w", err)
	}

	return newSecure(endpoints, bytes.NewBuffer(keyring))
}
