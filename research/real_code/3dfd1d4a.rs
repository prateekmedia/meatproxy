fn par_extend<I>(&mut self, par_iter: I)
where
    I: IntoParallelIterator<Item = T>,
{
    // See the vec_collect benchmarks in rayon-demo for different strategies.
    let par_iter = par_iter.into_par_iter();
    match par_iter.opt_len() {
        Some(len) => {
            // When Rust gets specialization, we can get here for indexed iterators
            // without relying on `opt_len`.  Until then, `special_extend()` fakes
            // an unindexed mode on the promise that `opt_len()` is accurate.
            special_extend(par_iter, len, self);
        }
        None => {
            // This works like `extend`, but `Vec::append` is more efficient.
            let list = super::extend::collect(par_iter);
            self.reserve(super::extend::len(&list));
            for mut vec in list {
                self.append(&mut vec);
            }
        }
    }
}
