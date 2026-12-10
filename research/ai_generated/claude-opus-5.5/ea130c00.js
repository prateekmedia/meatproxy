function compileTrust(val) {
  if (typeof val === 'function') {
    return val;
  }

  if (val === true) {
    return function trustAll() {
      return true;
    };
  }

  if (typeof val === 'number') {
    // Trust the nth hop from the front-facing proxy.
    return function trustHops(address, hop) {
      return hop < val;
    };
  }

  if (typeof val === 'string') {
    val = val
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean);
  }

  return proxyaddr.compile(val || []);
}