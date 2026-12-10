private static int ExecuteImpl(this IDbConnection cnn, ref CommandDefinition command)
{
    object param = command.Parameters;
    IEnumerable multiExec = GetMultiExec(param);
    Identity identity;
    CacheInfo info = null;
    if (multiExec != null)
    {
        if ((command.Flags & CommandFlags.Pipelined) != 0)
        {
            // this includes all the code for concurrent/overlapped query
            return ExecuteMultiImplAsync(cnn, command, multiExec).Result;
        }
        bool isFirst = true;
        int total = 0;
        bool wasClosed = cnn.State == ConnectionState.Closed;
        try
        {
            if (wasClosed) cnn.Open();
            using (var cmd = command.SetupCommand(cnn, null))
            {
                string masterSql = null;
                foreach (var obj in multiExec)
                {
                    if (isFirst)
                    {
                        masterSql = cmd.CommandText;
                        isFirst = false;
                        identity = new Identity(command.CommandText, cmd.CommandType, cnn, null, obj.GetType());
                        info = GetCacheInfo(identity, obj, command.AddToCache);
                    }
                    else
                    {
                        cmd.CommandText = masterSql; // because we do magic replaces on "in" etc
                        cmd.Parameters.Clear(); // current code is Add-tastic
                    }
                    info.ParamReader(cmd, obj);
                    total += cmd.ExecuteNonQuery();
                }
            }
            command.OnCompleted();
        }
        finally
        {
            if (wasClosed) cnn.Close();
        }
        return total;
    }

    // nice and simple
    if (param != null)
    {
        identity = new Identity(command.CommandText, command.CommandType, cnn, null, param.GetType());
        info = GetCacheInfo(identity, param, command.AddToCache);
    }
    return ExecuteCommand(cnn, ref command, param == null ? null : info.ParamReader);
}
