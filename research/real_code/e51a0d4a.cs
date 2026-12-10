protected virtual JsonDictionaryContract CreateDictionaryContract(Type objectType)
{
    JsonDictionaryContract contract = new JsonDictionaryContract(objectType);
    InitializeContract(contract);

    JsonContainerAttribute? containerAttribute = JsonTypeReflector.GetAttribute<JsonContainerAttribute>(objectType);
    if (containerAttribute?.NamingStrategyType != null)
    {
        NamingStrategy namingStrategy = JsonTypeReflector.GetContainerNamingStrategy(containerAttribute)!;
        contract.DictionaryKeyResolver = s => namingStrategy.GetDictionaryKey(s);
    }
    else
    {
        contract.DictionaryKeyResolver = ResolveDictionaryKey;
    }

    ConstructorInfo? overrideConstructor = GetAttributeConstructor(contract.NonNullableUnderlyingType);

    if (overrideConstructor != null)
    {
        ParameterInfo[] parameters = overrideConstructor.GetParameters();
        Type expectedParameterType = (contract.DictionaryKeyType != null && contract.DictionaryValueType != null)
            ? typeof(IEnumerable<>).MakeGenericType(typeof(KeyValuePair<,>).MakeGenericType(contract.DictionaryKeyType, contract.DictionaryValueType))
            : typeof(IDictionary);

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
