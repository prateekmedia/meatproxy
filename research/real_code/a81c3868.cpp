void write_bson(const BasicJsonType& j)
{
    switch (j.type())
    {
        case value_t::object:
        {
            write_bson_object(*j.m_value.object);
            break;
        }

        case value_t::null:
        case value_t::array:
        case value_t::string:
        case value_t::boolean:
        case value_t::number_integer:
        case value_t::number_unsigned:
        case value_t::number_float:
        case value_t::binary:
        case value_t::discarded:
        default:
        {
            JSON_THROW(type_error::create(317, "to serialize to BSON, top-level type must be object, but is " + std::string(j.type_name()), j));
        }
    }
}
