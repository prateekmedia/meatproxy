pub fn from_string(input: &str) -> Result<Option<Self>> {
    let mut it = input.split(':');
    let (fst, snd) = (it.next(), it.next());

    if it.next().is_some() {
        return Err(anyhow!(
            "more than one ':' present in owner string '{}'. See 'fd --help'.",
            input
        ));
    }

    let uid = Check::parse(fst, |s| {
        s.parse()
            .ok()
            .or_else(|| users::get_user_by_name(s).map(|user| user.uid()))
            .ok_or_else(|| anyhow!("'{}' is not a recognized user name", s))
    })?;
    let gid = Check::parse(snd, |s| {
        s.parse()
            .ok()
            .or_else(|| users::get_group_by_name(s).map(|group| group.gid()))
            .ok_or_else(|| anyhow!("'{}' is not a recognized group name", s))
    })?;

    if let (Check::Ignore, Check::Ignore) = (uid, gid) {
        Ok(None)
    } else {
        Ok(Some(OwnerFilter { uid, gid }))
    }
}
