public static bool CanReadMemberValue(MemberInfo member, bool nonPublic)
{
    switch (member.MemberType())
    {
        case MemberTypes.Field:
            FieldInfo fieldInfo = (FieldInfo)member;

            if (nonPublic)
            {
                return true;
            }
            else if (fieldInfo.IsPublic)
            {
                return true;
            }
            return false;
        case MemberTypes.Property:
            PropertyInfo propertyInfo = (PropertyInfo)member;

            if (!propertyInfo.CanRead)
            {
                return false;
            }
            if (nonPublic)
            {
                return true;
            }
            return (propertyInfo.GetGetMethod(nonPublic) != null);
        default:
            return false;
    }
}
