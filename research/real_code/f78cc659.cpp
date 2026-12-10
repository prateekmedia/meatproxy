void delete_old_()
{
    using details::os::filename_to_str;
    using details::os::remove_if_exists;

    filename_t current_file = file_helper_.filename();
    if (filenames_q_.full())
    {
        auto old_filename = std::move(filenames_q_.front());
        filenames_q_.pop_front();
        bool ok = remove_if_exists(old_filename) == 0;
        if (!ok)
        {
            filenames_q_.push_back(std::move(current_file));
            SPDLOG_THROW(spdlog_ex("Failed removing hourly file " + filename_to_str(old_filename), errno));
        }
    }
    filenames_q_.push_back(std::move(current_file));
}
