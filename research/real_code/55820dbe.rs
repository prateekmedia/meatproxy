fn record_matches(
    &mut self,
    searcher: &Searcher,
    bytes: &[u8],
    range: std::ops::Range<usize>,
) -> io::Result<()> {
    self.standard.matches.clear();
    if !self.needs_match_granularity {
        return Ok(());
    }
    // If printing requires knowing the location of each individual match,
    // then compute and stored those right now for use later. While this
    // adds an extra copy for storing the matches, we do amortize the
    // allocation for it and this greatly simplifies the printing logic to
    // the extent that it's easy to ensure that we never do more than
    // one search to find the matches (well, for replacements, we do one
    // additional search to perform the actual replacement).
    let matches = &mut self.standard.matches;
    find_iter_at_in_context(
        searcher,
        &self.matcher,
        bytes,
        range.clone(),
        |m| {
            let (s, e) = (m.start() - range.start, m.end() - range.start);
            matches.push(Match::new(s, e));
            true
        },
    )?;
    // Don't report empty matches appearing at the end of the bytes.
    if !matches.is_empty()
        && matches.last().unwrap().is_empty()
        && matches.last().unwrap().start() >= range.end
    {
        matches.pop().unwrap();
    }
    Ok(())
}
