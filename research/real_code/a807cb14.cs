public static object GetMemberValue(MemberInfo member, object target)
{
    ValidationUtils.ArgumentNotNull(member, nameof(member));
    ValidationUtils.ArgumentNotNull(target, nameof(target));

    switch (member.MemberType())
    {
        case MemberTypes.Field:
            return ((FieldInfo)member).GetValue(target);
        case MemberTypes.Property:
            try
            {
                return ((PropertyInfo)member).GetValue(target, null);
            }
            catch (TargetParameterCountException e)
            {
                throw new ArgumentException("MemberInfo '{0}' has index parameters".FormatWith(CultureInfo.InvariantCulture, member.Name), e);
            }
        default:
            throw new ArgumentException("MemberInfo '{0}' is not of type FieldInfo or PropertyInfo".FormatWith(CultureInfo.InvariantCulture, member.Name), nameof(member));
    }
}
