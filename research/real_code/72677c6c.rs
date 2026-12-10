pub fn generate(&self, path: impl AsRef<Path>, path_separator: Option<&str>) -> OsString {
    use self::Token::*;
    let path = path.as_ref();

    match *self {
        ArgumentTemplate::Tokens(ref tokens) => {
            let mut s = OsString::new();
            for token in tokens {
                match *token {
                    Basename => s.push(Self::replace_separator(basename(path), path_separator)),
                    BasenameNoExt => s.push(Self::replace_separator(
                        &remove_extension(basename(path).as_ref()),
                        path_separator,
                    )),
                    NoExt => s.push(Self::replace_separator(
                        &remove_extension(path),
                        path_separator,
                    )),
                    Parent => s.push(Self::replace_separator(&dirname(path), path_separator)),
                    Placeholder => {
                        s.push(Self::replace_separator(path.as_ref(), path_separator))
                    }
                    Text(ref string) => s.push(string),
                }
            }
            s
        }
        ArgumentTemplate::Text(ref text) => OsString::from(text),
    }
}
