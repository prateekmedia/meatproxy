protected virtual JsonArrayContract CreateArrayContract(Type objectType)
{
    JsonArrayContract contract = new JsonArrayContract(objectType);
    InitializeContract(contract);

    ConstructorInfo? overrideConstructor = GetAttributeConstructor(contract.NonNullableUnderlyingType);

    if (overrideConstructor != null)
    {
        ParameterInfo[] parameters = overrideConstructor.GetParameters();
        Type expectedParameterType = (contract.CollectionItemType != null)
            ? typeof(IEnumerable<>).MakeGenericType(contract.CollectionItemType)
            : typeof(IEnumerable);

        if (parameters.Length == 0)
        {
            contract.HasParameterizedCreator = false;
        }
        else if (parameters.Length == 1 && expectedParameterType.IsAssignableFrom(parameters[0].ParameterType))
        {
            contract.HasParameterizedCreator = true;
        }
        else
        {
            throw new JsonException("Constructor for '{0}' must have no parameters or a single parameter that implements '{1}'.".FormatWith(CultureInfo.InvariantCulture, contract.UnderlyingType, expectedParameterType));
        }

        contract.OverrideCreator = JsonTypeReflector.ReflectionDelegateFactory.CreateParameterizedConstructor(overrideConstructor);
    }

    return contract;
}
