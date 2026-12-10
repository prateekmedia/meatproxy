public static MemberInfo[] GetMemberPath(Type type, string fullMemberName)
{
    var memberNames = fullMemberName.Split('.');
    var members = new MemberInfo[memberNames.Length];
    Type previousType = type;
    for(int index = 0; index < memberNames.Length; index++)
    {
        var currentType = GetCurrentType(previousType);
        var memberName = memberNames[index];
        var property = currentType.GetInheritedProperty(memberName);
        if (property != null)
        {
            previousType = property.PropertyType;
            members[index] = property;
        }
        else if (currentType.GetInheritedField(memberName) is FieldInfo field)
        {
            previousType = field.FieldType;
            members[index] = field;
        }
        else
        {
            var method = currentType.GetInheritedMethod(memberName);
            previousType = method.ReturnType;
            members[index] = method;
        }
    }
    return members;
    static Type GetCurrentType(Type type) => type.IsGenericType && type.IsCollection() ? type.GenericTypeArguments[0] : type;
}
