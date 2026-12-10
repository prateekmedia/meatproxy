public static void SetMemberValue(this MemberInfo propertyOrField, object target, object value)
{
    if (propertyOrField is PropertyInfo property)
    {
        if (property.CanWrite)
        {
            property.SetValue(target, value, null);
        }
        return;
    }
    if (propertyOrField is FieldInfo field)
    {
        if (!field.IsInitOnly)
        {
            field.SetValue(target, value);
        }
        return;
    }
    throw Expected(propertyOrField);
}
