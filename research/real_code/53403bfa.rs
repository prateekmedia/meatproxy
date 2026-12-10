fn consume_iter<I>(self, iter: I) -> Self
where
    I: IntoIterator<Item = T>,
{
    let mut clone_first = self.clone_first;
    let between_item = self.item;
    let base = self.base.consume_iter(iter.into_iter().flat_map(|item| {
        let first = if clone_first {
            Some(between_item.clone())
        } else {
            clone_first = true;
            None
        };
        first.into_iter().chain(iter::once(item))
    }));
    IntersperseFolder {
        base,
        item: between_item,
        clone_first,
    }
}
