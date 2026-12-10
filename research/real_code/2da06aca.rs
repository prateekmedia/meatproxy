pub fn add_parents<P: AsRef<Path>>(
    &self,
    path: P,
) -> (Ignore, Option<Error>) {
    if !self.0.opts.parents
        && !self.0.opts.git_ignore
        && !self.0.opts.git_exclude
        && !self.0.opts.git_global
    {
        // If we never need info from parent directories, then don't do
        // anything.
        return (self.clone(), None);
    }
    if !self.is_root() {
        panic!("Ignore::add_parents called on non-root matcher");
    }
    let absolute_base = match path.as_ref().canonicalize() {
        Ok(path) => Arc::new(path),
        Err(_) => {
            // There's not much we can do here, so just return our
            // existing matcher. We drop the error to be consistent
            // with our general pattern of ignoring I/O errors when
            // processing ignore files.
            return (self.clone(), None);
        }
    };
    // List of parents, from child to root.
    let mut parents = vec![];
    let mut path = &**absolute_base;
    while let Some(parent) = path.parent() {
        parents.push(parent);
        path = parent;
    }
    let mut errs = PartialErrorBuilder::default();
    let mut ig = self.clone();
    for parent in parents.into_iter().rev() {
        let mut compiled = self.0.compiled.write().unwrap();
        if let Some(prebuilt) = compiled.get(parent.as_os_str()) {
            ig = prebuilt.clone();
            continue;
        }
        let (mut igtmp, err) = ig.add_child_path(parent);
        errs.maybe_push(err);
        igtmp.is_absolute_parent = true;
        igtmp.absolute_base = Some(absolute_base.clone());
        igtmp.has_git =
            if self.0.opts.require_git && self.0.opts.git_ignore {
                parent.join(".git").exists()
            } else {
                false
            };
        ig = Ignore(Arc::new(igtmp));
        compiled.insert(parent.as_os_str().to_os_string(), ig.clone());
    }
    (ig, errs.into_error_option())
}
