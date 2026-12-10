fn general_error_if_at_least_one_error() {
    assert_eq!(
        merge_exitcodes([ExitCode::GeneralError]),
        ExitCode::GeneralError
    );
    assert_eq!(
        merge_exitcodes([ExitCode::KilledBySigint]),
        ExitCode::GeneralError
    );
    assert_eq!(
        merge_exitcodes([ExitCode::KilledBySigint, ExitCode::Success]),
        ExitCode::GeneralError
    );
    assert_eq!(
        merge_exitcodes([ExitCode::Success, ExitCode::GeneralError]),
        ExitCode::GeneralError
    );
    assert_eq!(
        merge_exitcodes([ExitCode::GeneralError, ExitCode::KilledBySigint]),
        ExitCode::GeneralError
    );
}
