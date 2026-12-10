void write_bson_element(const string_t& name,
                        const BasicJsonType& j)
{
    switch (j.type())
    {
        case value_t::object:
            return write_bson_object_entry(name, *j.m_value.object);

        case value_t::array:
            return write_bson_array(name, *j.m_value.array);

        case value_t::binary:
            return write_bson_binary(name, *j.m_value.binary);

        case value_t::boolean:
            return write_bson_boolean(name, j.m_value.boolean);

        case value_t::number_float:
            return write_bson_double(name, j.m_value.number_float);

        case value_t::number_integer:
            return write_bson_integer(name, j.m_value.number_integer);

        case value_t::number_unsigned:
            return write_bson_unsigned(name, j);

        case value_t::string:
            return write_bson_string(name, *j.m_value.string);

        case value_t::null:
            return write_bson_null(name);

        // LCOV_EXCL_START
        case value_t::discarded:
        default:
            JSON_ASSERT(false); // NOLINT(cert-dcl03-c,hicpp-static-assert,misc-static-assert)
            return;
            // LCOV_EXCL_STOP
    }
}
