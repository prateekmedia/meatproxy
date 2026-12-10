private static IDataReader ExecuteReaderImpl(IDbConnection cnn, ref CommandDefinition command, CommandBehavior commandBehavior, out IDbCommand cmd)
{
    Action<IDbCommand, object> paramReader = GetParameterReader(cnn, ref command);
    cmd = null;
    bool wasClosed = cnn.State == ConnectionState.Closed, disposeCommand = true;
    try
    {
        cmd = command.SetupCommand(cnn, paramReader);
        if (wasClosed) cnn.Open();
        var reader = ExecuteReaderWithFlagsFallback(cmd, wasClosed, commandBehavior);
        wasClosed = false; // don't dispose before giving it to them!
        disposeCommand = false;
        // note: command.FireOutputCallbacks(); would be useless here; parameters come at the **end** of the TDS stream
        return reader;
    }
    finally
    {
        if (wasClosed) cnn.Close();
        if (cmd != null && disposeCommand)
        {
            cmd.Parameters.Clear();
            cmd.Dispose();
        }
    }
}
