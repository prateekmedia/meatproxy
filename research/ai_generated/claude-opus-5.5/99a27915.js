function createSymlinkSync (srcpath, dstpath, type) {
  function symlinkTypeSync (srcpath, type) {
    if (type) return type;
    try {
      return fs.lstatSync(srcpath).isDirectory() ? 'dir' : 'file';
    } catch {
      return 'file';
    }
  }

  function resolveSourceSync (srcpath, dstpath) {
    if (path.isAbsolute(srcpath)) {
      fs.lstatSync(srcpath);
      return { toCwd: srcpath, toDst: srcpath };
    }

    const relativeToDst = path.join(path.dirname(dstpath), srcpath);
    if (fs.existsSync(relativeToDst)) {
      return { toCwd: relativeToDst, toDst: srcpath };
    }

    fs.lstatSync(srcpath);
    return { toCwd: srcpath, toDst: path.relative(path.dirname(dstpath), srcpath) };
  }

  if (fs.existsSync(dstpath)) {
    const existing = fs.lstatSync(dstpath);
    if (existing.isSymbolicLink()) return undefined;
  }

  const resolved = resolveSourceSync(srcpath, dstpath);
  const linkType = symlinkTypeSync(resolved.toCwd, type);

  fs.mkdirSync(path.dirname(dstpath), { recursive: true });
  return fs.symlinkSync(resolved.toDst, dstpath, linkType);
}