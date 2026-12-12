pub fn from_string(input: &str) -> Result<Option<Self>> {
    fn parse<F>(spec: &str, resolve_name: F) -> Result<Check<u32>>
    where
        F: Fn(&str) -> Result<u32>,
    {
        let (negated, body) = match spec.strip_prefix('!') {
            Some(rest) => (true, rest),
            None => (false, spec),
        };

        if body.is_empty() {
            if negated {
                return Err(anyhow!("'!' must be followed by a user or group"));
            }
            return Ok(Check::Ignore);
        }

        let id = match body.parse::<u32>() {
            Ok(id) => id,
            Err(_) => resolve_name(body)?,
        };

        Ok(if negated {
            Check::NotEq(id)
        } else {
            Check::Equal(id)
        })
    }

    let mut parts = input.splitn(2, ':');
    let user_part = parts.next().unwrap_or("");
    let group_part = parts.next().unwrap_or("");

    if group_part.contains(':') {
        return Err(anyhow!("'{}' is not a valid user:group specifier", input));
    }

    let uid = parse(user_part, |name| {
        User::from_name(name)
            .ok()
            .flatten()
            .map(|user| user.uid.as_raw())
            .ok_or_else(|| anyhow!("'{}' is not a recognized user name", name))
    })?;

    let gid = parse(group_part, |name| {
        Group::from_name(name)
            .ok()
            .flatten()
            .map(|group| group.gid.as_raw())
            .ok_or_else(|| anyhow!("'{}' is not a recognized group name", name))
    })?;

    if uid == Check::Ignore && gid == Check::Ignore {
        Ok(None)
    } else {
        Ok(Some(OwnerFilter { uid, gid }))
    }
}