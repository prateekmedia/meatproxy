public static PropertyInfo GetProperty(this Type type, string name, BindingFlags bindingFlags, object? placeholder1, Type propertyType, IList<Type> indexParameters, object? placeholder2)
{
    IEnumerable<PropertyInfo> propertyInfos = type.GetProperties(bindingFlags);

    return propertyInfos.Where(p =>
    {
        if (name != null && name != p.Name)
        {
            return false;
        }
        if (propertyType != null && propertyType != p.PropertyType)
        {
            return false;
        }
        if (indexParameters != null)
        {
            if (!p.GetIndexParameters().Select(ip => ip.ParameterType).SequenceEqual(indexParameters))
            {
                return false;
            }
        }

        return true;
    }).SingleOrDefault();
}
