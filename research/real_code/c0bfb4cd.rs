fn par_split_whitespace(&self) -> SplitWhitespace<'_> {
    SplitWhitespace(self.as_parallel_string())
}

/// Returns a parallel iterator over substrings that match a
/// given character or predicate, similar to `str::matches`.
///
/// Note: the `Pattern` trait is private, for use only by Rayon itself.
/// It is implemented for `char` and any `F: Fn(char) -> bool + Sync + Send`.
///
/// # Examples
///
/// ```
/// use rayon::prelude::*;
/// let total = "1, 2, buckle, 3, 4, door"
///    .par_matches(char::is_numeric)
///    .map(|s| s.parse::<i32>().expect("digit"))
///    .sum();
/// assert_eq!(10, total);
/// ```
fn par_matches<P: Pattern>(&self, pattern: P) -> Matches<'_, P> {
    Matches {
