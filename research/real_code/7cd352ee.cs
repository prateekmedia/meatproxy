public static async Task<GridReader> QueryMultipleAsync(this IDbConnection cnn, CommandDefinition command)
{
    object param = command.Parameters;
    var identity = new Identity(command.CommandText, command.CommandType, cnn, typeof(GridReader), param?.GetType());
    CacheInfo info = GetCacheInfo(identity, param, command.AddToCache);

    DbCommand cmd = null;
    IDataReader reader = null;
    bool wasClosed = cnn.State == ConnectionState.Closed;
    try
    {
        if (wasClosed) await cnn.TryOpenAsync(command.CancellationToken).ConfigureAwait(false);
        cmd = command.TrySetupAsyncCommand(cnn, info.ParamReader);
        reader = await ExecuteReaderWithFlagsFallbackAsync(cmd, wasClosed, CommandBehavior.SequentialAccess, command.CancellationToken).ConfigureAwait(false);

        var result = new GridReader(cmd, reader, identity, command.Parameters as DynamicParameters, command.AddToCache, command.CancellationToken);
        wasClosed = false; // *if* the connection was closed and we got this far, then we now have a reader
        // with the CloseConnection flag, so the reader will deal with the connection; we
        // still need something in the "finally" to ensure that broken SQL still results
        // in the connection closing itself
        return result;
    }
    catch
    {
        if (reader != null)
        {
            if (!reader.IsClosed)
            {
                try { cmd.Cancel(); }
                catch
                { /* don't spoil the existing exception */
                }
            }
            reader.Dispose();
        }
        cmd?.Dispose();
        if (wasClosed) cnn.Close();
        throw;
    }
}
