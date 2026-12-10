public static bool CanSetMemberValue(MemberInfo member, bool nonPublic, bool canSetReadOnly)
{
    switch (member.MemberType())
    {
        case MemberTypes.Field:
            FieldInfo fieldInfo = (FieldInfo)member;

            if (fieldInfo.IsLiteral)
            {
                return false;
            }
            if (fieldInfo.IsInitOnly && !canSetReadOnly)
            {
                return false;
            }
            if (nonPublic)
            {
                return true;
            }
            if (fieldInfo.IsPublic)
            {
                return true;
            }
            return false;
        case MemberTypes.Property:
            PropertyInfo propertyInfo = (PropertyInfo)member;

            if (!propertyInfo.CanWrite)
            {
                return false;
            }
            if (nonPublic)
            {
                return true;
            }
            return (propertyInfo.GetSetMethod(nonPublic) != null);
        default:
            return false;
    }
}
