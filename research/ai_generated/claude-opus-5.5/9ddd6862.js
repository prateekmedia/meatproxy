function rmkidsSync (p, options) {
  const fs = options || require('fs');
  const entries = fs.readdirSync(p);

  for (const entry of entries) {
    rimrafSync(path.join(p, entry), options);
  }

  // Windows can briefly hold a handle on a directory after its children are
  // removed, so retry rmdir a few times before giving up.
  const isWindows = process.platform === 'win32';
  const maxRetries = isWindows ? 100 : 1;
  let lastError;

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return fs.rmdirSync(p);
    } catch (err) {
      lastError = err;
      const retryable = isWindows && (err.code === 'ENOTEMPTY' || err.code === 'EBUSY' || err.code === 'EPERM');
      if (!retryable) throw err;
    }
  }

  throw lastError;
}
