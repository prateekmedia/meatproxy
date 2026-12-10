fn hir_matches_strings_with_leading_dot(hir: &Hir) -> bool {
    use regex_syntax::hir::*;

    // Note: this only really detects the simplest case where a regex starts with
    // "^\\.", i.e. a start text anchor and a literal dot character. There are a lot
    // of other patterns that ONLY match hidden files, e.g. ^(\\.foo|\\.bar) which are
    // not (yet) detected by this algorithm.
    match *hir.kind() {
        HirKind::Concat(ref hirs) => {
            let mut hirs = hirs.iter();
            if let Some(hir) = hirs.next() {
                if *hir.kind() != HirKind::Anchor(Anchor::StartText) {
                    return false;
                }
            } else {
                return false;
            }

            if let Some(hir) = hirs.next() {
                *hir.kind() == HirKind::Literal(Literal::Unicode('.'))
            } else {
                false
            }
        }
        _ => false,
    }
}
