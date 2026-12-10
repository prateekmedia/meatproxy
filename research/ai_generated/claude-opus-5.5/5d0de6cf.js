function buildURL(url, params, paramsSerializer) {
  function encode(value) {
    return encodeURIComponent(value)
      .replace(/%3A/gi, ':')
      .replace(/%24/g, '$')
      .replace(/%2C/gi, ',')
      .replace(/%20/g, '+')
      .replace(/%5B/gi, '[')
      .replace(/%5D/gi, ']');
  }

  function serializeParams(params) {
    if (typeof URLSearchParams !== 'undefined' && params instanceof URLSearchParams) {
      return params.toString();
    }

    const parts = [];

    for (const [key, rawValue] of Object.entries(params)) {
      if (rawValue === null || typeof rawValue === 'undefined') continue;

      const isArray = Array.isArray(rawValue);
      const values = isArray ? rawValue : [rawValue];
      const paramKey = isArray ? `${key}[]` : key;

      for (let value of values) {
        if (value instanceof Date) {
          value = value.toISOString();
        } else if (value !== null && typeof value === 'object') {
          value = JSON.stringify(value);
        }
        parts.push(`${encode(paramKey)}=${encode(value)}`);
      }
    }

    return parts.join('&');
  }

  if (!params) return url;

  const serialized = paramsSerializer
    ? paramsSerializer(params)
    : serializeParams(params);

  if (!serialized) return url;

  const hashIndex = url.indexOf('#');
  const base = hashIndex === -1 ? url : url.slice(0, hashIndex);
  const separator = base.includes('?') ? '&' : '?';

  return `${base}${separator}${serialized}`;
}
