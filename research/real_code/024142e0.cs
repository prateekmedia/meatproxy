public void ApplyInheritedPropertyMap(PropertyMap inheritedMappedProperty)
{
    if (Ignored)
    {
        return;
    }
    if (!IsResolveConfigured)
    {
        if (inheritedMappedProperty.Ignored)
        {
            _canResolveValue = false;
            Ignored = true;
            return;
        }
        _canResolveValue = true;
        if (inheritedMappedProperty.IsResolveConfigured)
        {
            _sourceType = inheritedMappedProperty._sourceType;
            CustomMapExpression = inheritedMappedProperty.CustomMapExpression;
            CustomMapFunction = inheritedMappedProperty.CustomMapFunction;
            ValueResolverConfig = inheritedMappedProperty.ValueResolverConfig;
            ValueConverterConfig = inheritedMappedProperty.ValueConverterConfig;
        }
        else if (_sourceMembers.Length == 0)
        {
            _sourceType = inheritedMappedProperty._sourceType;
            _sourceMembers = inheritedMappedProperty._sourceMembers;
        }
    }
    AllowNull ??= inheritedMappedProperty.AllowNull;
    Condition ??= inheritedMappedProperty.Condition;
    PreCondition ??= inheritedMappedProperty.PreCondition;
    NullSubstitute ??= inheritedMappedProperty.NullSubstitute;
    MappingOrder ??= inheritedMappedProperty.MappingOrder;
    UseDestinationValue ??= inheritedMappedProperty.UseDestinationValue;
    ExplicitExpansion ??= inheritedMappedProperty.ExplicitExpansion;
    if (inheritedMappedProperty._valueTransformerConfigs != null)
    {
        _valueTransformerConfigs ??= new();
        _valueTransformerConfigs.InsertRange(0, inheritedMappedProperty._valueTransformerConfigs);
    }
}
