// WatchChannel streams updates for the provider's path. The returned bool
// channel stops the watch when closed or written to.
func (rc remoteConfigProvider) WatchChannel(rp config.RemoteProvider) (<-chan *config.RemoteResponse, chan bool) {
	quit := make(chan bool)
	out := make(chan *config.RemoteResponse)

	if rp == nil {
		close(out)
		return out, quit
	}

	cm, err := getConfigManager(rp)
	if err != nil {
		go func() {
			defer close(out)
			select {
			case out <- &config.RemoteResponse{Error: err}:
			case <-quit:
			}
		}()
		return out, quit
	}

	updates := cm.Watch(rp.Path(), quit)

	go func() {
		defer close(out)
		for {
			select {
			case <-quit:
				return
			case resp, ok := <-updates:
				if !ok {
					return
				}

				msg := &config.RemoteResponse{
					Error: resp.Error,
					Value: resp.Value,
				}

				select {
				case out <- msg:
				case <-quit:
					return
				}
			}
		}
	}()

	return out, quit
}
