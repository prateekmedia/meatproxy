            internal static List<string> GetParamNames(object o)
            {
                if (o is DynamicParameters parameters)
                {
                    return parameters.ParameterNames.ToList();
                }

                if (!paramNameCache.TryGetValue(o.GetType(), out List<string> paramNames))
                {
                    paramNames = new List<string>();
                    foreach (var prop in o.GetType().GetProperties(BindingFlags.Instance | BindingFlags.Public).Where(p => p.GetGetMethod(false) != null))
                    {
                        var attribs = prop.GetCustomAttributes(typeof(IgnorePropertyAttribute), true);
#pragma warning disable IDE0019 // Use pattern matching - complex enough here
                        var attr = attribs.FirstOrDefault() as IgnorePropertyAttribute;
#pragma warning restore IDE0019 // Use pattern matching
                        if (attr == null || (!attr.Value))
                        {
                            paramNames.Add(prop.Name);
                        }
                    }
                    paramNameCache[o.GetType()] = paramNames;
                }
                return paramNames;
            }
