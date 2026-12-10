internal IDbCommand SetupCommand(IDbConnection cnn, Action<IDbCommand, object> paramReader)
{
    var cmd = cnn.CreateCommand();
    var init = GetInit(cmd.GetType());
    init?.Invoke(cmd);
    if (Transaction != null)
        cmd.Transaction = Transaction;
    cmd.CommandText = CommandText;
    if (CommandTimeout.HasValue)
    {
        cmd.CommandTimeout = CommandTimeout.Value;
    }
    else if (SqlMapper.Settings.CommandTimeout.HasValue)
    {
        cmd.CommandTimeout = SqlMapper.Settings.CommandTimeout.Value;
    }
    if (CommandType.HasValue)
        cmd.CommandType = CommandType.Value;
    paramReader?.Invoke(cmd, Parameters);
    return cmd;
}
