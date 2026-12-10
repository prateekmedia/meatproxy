private static Func<T, T> GenerateCloner()
{
    var dm = new DynamicMethod("DoClone", typeof(T), new Type[] { typeof(T) }, true);
    var ctor = typeof(T).GetConstructor(Type.EmptyTypes);

    var il = dm.GetILGenerator();

    var typed = il.DeclareLocal(typeof(T));

    il.Emit(OpCodes.Newobj, ctor);
    il.Emit(OpCodes.Stloc, typed);

    foreach (var prop in RelevantProperties())
    {
        il.Emit(OpCodes.Ldloc, typed);
        // [clone]
        il.Emit(OpCodes.Ldarg_0);
        // [clone, source]
        il.Emit(OpCodes.Callvirt, prop.GetGetMethod(true));
        // [clone, source val]
        il.Emit(OpCodes.Callvirt, prop.GetSetMethod(true));
        // []
    }

    // Load new constructed obj on eval stack -> 1 item on stack
    il.Emit(OpCodes.Ldloc, typed);
    // Return constructed object.   --> 0 items on stack
    il.Emit(OpCodes.Ret);

    var myExec = dm.CreateDelegate(typeof(Func<T, T>));

    return (Func<T, T>)myExec;
}
