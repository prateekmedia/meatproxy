public void AssertConfigurationIsValid(IEnumerable<TypeMap> typeMaps)
{
    var maps = typeMaps as TypeMap[] ?? typeMaps.ToArray();
    var badTypeMaps =
        (from typeMap in maps
            where typeMap.ShouldCheckForValid
            let unmappedPropertyNames = typeMap.GetUnmappedPropertyNames()
            let canConstruct = typeMap.PassesCtorValidation
            where unmappedPropertyNames.Length > 0 || !canConstruct
            select new AutoMapperConfigurationException.TypeMapConfigErrors(typeMap, unmappedPropertyNames, canConstruct)
            ).ToArray();

    if (badTypeMaps.Any())
    {
        throw new AutoMapperConfigurationException(badTypeMaps);
    }

    var typeMapsChecked = new List<TypeMap>();
    var configExceptions = new List<Exception>();

    foreach (var typeMap in maps)
    {
        try
        {
            DryRunTypeMap(typeMapsChecked, typeMap.Types, typeMap, null);
        }
        catch (Exception e)
        {
            configExceptions.Add(e);
        }
    }

    if (configExceptions.Count > 1)
    {
        throw new AggregateException(configExceptions);
    }
    if (configExceptions.Count > 0)
    {
        throw configExceptions[0];
    }
}
