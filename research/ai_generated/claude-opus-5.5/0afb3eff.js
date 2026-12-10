function dispatchRequest(config) {
  function throwIfCancellationRequested(config) {
    if (config.cancelToken) {
      config.cancelToken.throwIfRequested();
    }
    if (config.signal && config.signal.aborted) {
      throw new Cancel('canceled');
    }
  }

  function flattenHeaders(headers, method) {
    const METHODS_WITH_SCOPED_HEADERS = ['delete', 'get', 'head', 'post', 'put', 'patch', 'common'];
    const source = headers || {};
    const flattened = {
      ...source.common,
      ...source[method],
      ...source,
    };

    for (const key of METHODS_WITH_SCOPED_HEADERS) {
      delete flattened[key];
    }

    return flattened;
  }

  throwIfCancellationRequested(config);

  config.headers = config.headers || {};
  config.data = transformData.call(config, config.data, config.headers, config.transformRequest);
  config.headers = flattenHeaders(config.headers, config.method);

  const adapter = config.adapter || defaults.adapter;
  if (typeof adapter !== 'function') {
    return Promise.reject(new TypeError('No adapter available to dispatch the request'));
  }

  return adapter(config).then(
    (response) => {
      throwIfCancellationRequested(config);
      response.data = transformData.call(
        config,
        response.data,
        response.headers,
        config.transformResponse
      );
      return response;
    },
    (reason) => {
      if (!isCancel(reason)) {
        throwIfCancellationRequested(config);

        if (reason && reason.response) {
          reason.response.data = transformData.call(
            config,
            reason.response.data,
            reason.response.headers,
            config.transformResponse
          );
        }
      }
      return Promise.reject(reason);
    }
  );
}