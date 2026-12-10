async function listLocales() {
  const LOCALES_DIR = path.resolve(__dirname, '../src/locale');

  let entries;
  try {
    entries = await fs.readdir(LOCALES_DIR, { withFileTypes: true });
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    throw err;
  }

  const candidates = entries
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('_'))
    .map((entry) => entry.name);

  const checks = await Promise.all(
    candidates.map(async (code) => {
      const fullPath = path.join(LOCALES_DIR, code);
      try {
        await fs.access(path.join(fullPath, 'index.js'));
        return { code, fullPath };
      } catch {
        return null;
      }
    })
  );

  return checks
    .filter(Boolean)
    .sort((a, b) => a.code.localeCompare(b.code));
}