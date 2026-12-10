private void ApplyMemberMaps(TypeMap currentMap, IGlobalConfiguration configurationProvider)
{
    if (!currentMap.HasIncludedMembers)
    {
        return;
    }
    foreach (var includedMemberExpression in currentMap.GetAllIncludedMembers())
    {
        var includedMap = configurationProvider.GetIncludedTypeMap(includedMemberExpression.Body.Type, currentMap.DestinationType);
        var includedMember = new IncludedMember(includedMap, includedMemberExpression);
        if (currentMap.AddMemberMap(includedMember))
        {
            ApplyMemberMaps(includedMap, configurationProvider);
            foreach (var inheritedIncludedMember in includedMap.IncludedMembersTypeMaps)
            {
                currentMap.AddMemberMap(includedMember.Chain(inheritedIncludedMember));
            }
        }
    }
}
