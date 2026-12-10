// ClientIP returns the best guess at the real client IP. Forwarding headers
// are only honoured when the direct peer is a trusted proxy.
func (c *Context) ClientIP() string {
	validateHeader := func(header string) (clientIP string, valid bool) {
		if header == "" {
			return "", false
		}

		items := strings.Split(header, ",")
		for i := len(items) - 1; i >= 0; i-- {
			ipStr := strings.TrimSpace(items[i])
			ip := net.ParseIP(ipStr)
			if ip == nil {
				return "", false
			}

			if i == 0 || !c.engine.isTrustedProxy(ip) {
				return ipStr, true
			}
		}

		return "", false
	}

	// A trusted platform (e.g. a CDN) may supply the client IP directly.
	if c.engine.TrustedPlatform != "" {
		if addr := c.requestHeader(c.engine.TrustedPlatform); addr != "" {
			return addr
		}
	}

	if c.engine.AppEngine {
		if addr := c.requestHeader("X-Appengine-Remote-Addr"); addr != "" {
			return addr
		}
	}

	remoteIP := net.ParseIP(c.RemoteIP())
	if remoteIP == nil {
		return ""
	}

	if c.engine.ForwardedByClientIP && c.engine.RemoteIPHeaders != nil && c.engine.isTrustedProxy(remoteIP) {
		for _, header := range c.engine.RemoteIPHeaders {
			if ip, valid := validateHeader(c.requestHeader(header)); valid {
				return ip
			}
		}
	}

	return remoteIP.String()
}