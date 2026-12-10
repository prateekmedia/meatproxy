// BasicAuthForRealm returns middleware enforcing HTTP Basic auth against the
// given accounts. An empty realm defaults to "Authorization Required".
func BasicAuthForRealm(accounts Accounts, realm string) HandlerFunc {
	type authPair struct {
		header string
		user   string
	}

	buildAuthPairs := func(accounts Accounts) []authPair {
		if len(accounts) == 0 {
			panic("BasicAuth: accounts must not be empty")
		}

		pairs := make([]authPair, 0, len(accounts))
		for user, password := range accounts {
			if user == "" {
				panic("BasicAuth: user name can not be empty")
			}
			credentials := base64.StdEncoding.EncodeToString([]byte(user + ":" + password))
			pairs = append(pairs, authPair{header: "Basic " + credentials, user: user})
		}
		return pairs
	}

	findUser := func(pairs []authPair, header string) (string, bool) {
		if header == "" {
			return "", false
		}
		for _, pair := range pairs {
			if subtle.ConstantTimeCompare([]byte(pair.header), []byte(header)) == 1 {
				return pair.user, true
			}
		}
		return "", false
	}

	if realm == "" {
		realm = "Authorization Required"
	}
	challenge := "Basic realm=" + strconv.Quote(realm)

	pairs := buildAuthPairs(accounts)

	return func(c *Context) {
		user, ok := findUser(pairs, c.requestHeader("Authorization"))
		if !ok {
			c.Header("WWW-Authenticate", challenge)
			c.AbortWithStatus(http.StatusUnauthorized)
			return
		}

		c.Set("user", user)
	}
}