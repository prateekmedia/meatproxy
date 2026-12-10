#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct OwnerFilter {
    uid: Check<u32>,
    gid: Check<u32>,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Check<T> {
    Equal(T),
    NotEq(T),
    Ignore,
}

impl OwnerFilter {
    /// Parses an owner constraint of the form `[user][:group]`, where either
    /// part may be a name or numeric id and may be prefixed with `!` to
    /// negate it.
    ///
    /// Returns an error if the string is invalid, and `Ok(None)` if it is
    /// valid but has no effect (such as `""` or `":"`).
    pub fn from_string(input: &str) -> Result<Option<Self>> {
        let mut parts = input.splitn(2, ':');
        let user_part = parts.next().unwrap_or("");
        let group_part = parts.next().unwrap_or("");

        if group_part.contains(':') {
            return Err(anyhow!("'{}' is not a valid user:group specifier", input));
        }

        let uid = Check::parse(user_part, |name| {
            User::from_name(name)
                .ok()
                .flatten()
                .map(|user| user.uid.as_raw())
                .ok_or_else(|| anyhow!("'{}' is not a recognized user name", name))
        })?;

        let gid = Check::parse(group_part, |name| {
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
}

impl Check<u32> {
    fn parse<F>(spec: &str, resolve_name: F) -> Result<Self>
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
}
