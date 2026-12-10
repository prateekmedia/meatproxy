#[cfg(windows)]
#[test]
fn generate_custom_path_separator_windows() {
    let te = TestEnv::new(DEFAULT_DIRS, DEFAULT_FILES);

    // The separator only affects output; the search itself must be unchanged.
    te.assert_output(
        &["--path-separator=#", "foo"],
        "a.foo
        one#
        one#b.foo
        one#two#
        one#two#c.foo
        one#two#C.Foo2
        one#two#three#
        one#two#three#d.foo
        one#two#three#directory_foo#",
    );

    te.assert_output(
        &["--path-separator=//", "--type", "f", "c.foo"],
        "one//two//c.foo",
    );
}
