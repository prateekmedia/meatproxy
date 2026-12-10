/* Remove and return the node addressed by a JSON pointer, or NULL if the
 * path doesn't resolve. The caller owns the returned node. */
static json_node *detach_path(json_node *object, const unsigned char *path, const bool case_sensitive)
{
    unsigned char *parent_path = NULL;
    unsigned char *child_pointer = NULL;
    json_node *parent = NULL;
    json_node *detached = NULL;

    if (object == NULL || path == NULL)
    {
        return NULL;
    }

    parent_path = (unsigned char *)strdup((const char *)path);
    if (parent_path == NULL)
    {
        return NULL;
    }

    child_pointer = (unsigned char *)strrchr((char *)parent_path, '/');
    if (child_pointer == NULL)
    {
        goto cleanup;
    }

    /* Split "a/b/c" into parent "a/b" and child key "c". */
    *child_pointer = '\0';
    child_pointer++;

    parent = get_item_from_pointer(object, (char *)parent_path, case_sensitive);
    decode_pointer_inplace(child_pointer);

    if (json_is_array(parent))
    {
        size_t index = 0;
        if (!decode_array_index_from_pointer(child_pointer, &index))
        {
            goto cleanup;
        }
        detached = json_detach_item_from_array(parent, (int)index);
    }
    else if (json_is_object(parent))
    {
        detached = case_sensitive
            ? json_detach_item_from_object_case_sensitive(parent, (char *)child_pointer)
            : json_detach_item_from_object(parent, (char *)child_pointer);
    }

cleanup:
    free(parent_path);
    return detached;
}
