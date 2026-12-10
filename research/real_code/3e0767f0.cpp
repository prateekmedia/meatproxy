void sink_it_(const details::log_msg &msg) override
{
    int err;

    size_t length = msg.payload.size();
    // limit to max int
    if (length > static_cast<size_t>(std::numeric_limits<int>::max()))
    {
        length = static_cast<size_t>(std::numeric_limits<int>::max());
    }

    // Do not send source location if not available
    if (msg.source.empty())
    {
        // Note: function call inside '()' to avoid macro expansion
        err = (sd_journal_send)("MESSAGE=%.*s", static_cast<int>(length), msg.payload.data(), "PRIORITY=%d", syslog_level(msg.level),
            "SYSLOG_IDENTIFIER=%.*s", static_cast<int>(msg.logger_name.size()), msg.logger_name.data(), nullptr);
    }
    else
    {
        err = (sd_journal_send)("MESSAGE=%.*s", static_cast<int>(length), msg.payload.data(), "PRIORITY=%d", syslog_level(msg.level),
            "SYSLOG_IDENTIFIER=%.*s", static_cast<int>(msg.logger_name.size()), msg.logger_name.data(), "CODE_FILE=%s",
            msg.source.filename, "CODE_LINE=%d", msg.source.line, "CODE_FUNC=%s", msg.source.funcname, nullptr);
    }

    if (err)
    {
        throw_spdlog_ex("Failed writing to systemd", errno);
    }
}
