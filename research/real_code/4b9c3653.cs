public void ApplyConfiguration(IMappingExpression mappingExpression)
{
    if (ReverseMap)
    {
        mappingExpression.ReverseMap();
    }

    if (ConstructUsingServiceLocator)
    {
        mappingExpression.ConstructUsingServiceLocator();
    }

    if (MaxDepth > 0)
    {
        mappingExpression.MaxDepth(MaxDepth);
    }

    if (PreserveReferences)
    {
        mappingExpression.PreserveReferences();
    }

    if (DisableCtorValidation)
    {
        mappingExpression.DisableCtorValidation();
    }

    if (IncludeAllDerived)
    {
        mappingExpression.IncludeAllDerived();
    }

    if (TypeConverter != null)
    {
        mappingExpression.ConvertUsing(TypeConverter);
    }
}
