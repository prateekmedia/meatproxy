iterator insert(const_iterator pos, const_iterator first, const_iterator last)
{
    // insert only works for arrays
    if (JSON_HEDLEY_UNLIKELY(!is_array()))
    {
        JSON_THROW(type_error::create(309, "cannot use insert() with " + std::string(type_name()), *this));
    }

    // check if iterator pos fits to this JSON value
    if (JSON_HEDLEY_UNLIKELY(pos.m_object != this))
    {
        JSON_THROW(invalid_iterator::create(202, "iterator does not fit current value", *this));
    }

    // check if range iterators belong to the same JSON object
    if (JSON_HEDLEY_UNLIKELY(first.m_object != last.m_object))
    {
        JSON_THROW(invalid_iterator::create(210, "iterators do not fit", *this));
    }

    if (JSON_HEDLEY_UNLIKELY(first.m_object == this))
    {
        JSON_THROW(invalid_iterator::create(211, "passed iterators may not belong to container", *this));
    }

    // insert to array and return iterator
    return insert_iterator(pos, first.m_it.array_iterator, last.m_it.array_iterator);
}
