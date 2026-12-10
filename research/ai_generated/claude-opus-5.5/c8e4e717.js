function createFile (file, callback) {
  const makeFile = () => {
    fs.writeFile(file, '', (err) => callback(err || null));
  };

  fs.stat(file, (statErr, stats) => {
    if (!statErr && stats.isFile()) return callback(null);

    const dir = path.dirname(file);
    fs.stat(dir, (dirErr, dirStats) => {
      if (dirErr) {
        if (dirErr.code !== 'ENOENT') return callback(dirErr);
        return fs.mkdir(dir, { recursive: true }, (mkdirErr) => {
          if (mkdirErr) return callback(mkdirErr);
          makeFile();
        });
      }

      if (dirStats.isDirectory()) return makeFile();

      // Parent path exists but isn't a directory; surface the real error.
      fs.readdir(dir, (readErr) => callback(readErr || new Error(`${dir} is not a directory`)));
    });
  });
}
