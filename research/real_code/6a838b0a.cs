private static Action<IDbCommand> GetInit(Type commandType)
{
    if (commandType == null)
        return null; // GIGO
    if (SqlMapper.Link<Type, Action<IDbCommand>>.TryGet(commandInitCache, commandType, out Action<IDbCommand> action))
    {
        return action;
    }
    var bindByName = GetBasicPropertySetter(commandType, "BindByName", typeof(bool));
    var initialLongFetchSize = GetBasicPropertySetter(commandType, "InitialLONGFetchSize", typeof(int));

    action = null;
    if (bindByName != null || initialLongFetchSize != null)
    {
        var method = new DynamicMethod(commandType.Name + "_init", null, new Type[] { typeof(IDbCommand) });
        var il = method.GetILGenerator();

        if (bindByName != null)
        {
            // .BindByName = true
            il.Emit(OpCodes.Ldarg_0);
            il.Emit(OpCodes.Castclass, commandType);
            il.Emit(OpCodes.Ldc_I4_1);
            il.EmitCall(OpCodes.Callvirt, bindByName, null);
        }
        if (initialLongFetchSize != null)
        {
            // .InitialLONGFetchSize = -1
            il.Emit(OpCodes.Ldarg_0);
            il.Emit(OpCodes.Castclass, commandType);
            il.Emit(OpCodes.Ldc_I4_M1);
            il.EmitCall(OpCodes.Callvirt, initialLongFetchSize, null);
        }
        il.Emit(OpCodes.Ret);
        action = (Action<IDbCommand>)method.CreateDelegate(typeof(Action<IDbCommand>));
    }
    // cache it
    SqlMapper.Link<Type, Action<IDbCommand>>.TryAdd(ref commandInitCache, commandType, ref action);
    return action;
}
