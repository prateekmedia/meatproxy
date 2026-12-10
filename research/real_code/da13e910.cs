public void AddDynamicParams(object param)
{
    var obj = param;
    if (obj != null)
    {
        if (obj is DynamicParameters subDynamic)
        {
            if (subDynamic.parameters != null)
            {
                foreach (var kvp in subDynamic.parameters)
                {
                    parameters.Add(kvp.Key, kvp.Value);
                }
            }

            if (subDynamic.templates != null)
            {
                templates ??= new List<object>();
                foreach (var t in subDynamic.templates)
                {
                    templates.Add(t);
                }
            }
        }
        else
        {
            if (obj is IEnumerable<KeyValuePair<string, object>> dictionary)
            {
                foreach (var kvp in dictionary)
                {
                    Add(kvp.Key, kvp.Value, null, null, null);
                }
            }
            else
            {
                templates ??= new List<object>();
                templates.Add(obj);
            }
        }
    }
}
