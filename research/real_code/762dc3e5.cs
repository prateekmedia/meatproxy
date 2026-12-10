private protected Identity(string sql, CommandType? commandType, string connectionString, Type type, Type parametersType, int otherTypesHash, int gridIndex)
{
    this.sql = sql;
    this.commandType = commandType;
    this.connectionString = connectionString;
    this.type = type;
    this.parametersType = parametersType;
    this.gridIndex = gridIndex;
    unchecked
    {
        hashCode = 17; // we *know* we are using this in a dictionary, so pre-compute this
        hashCode = (hashCode * 23) + commandType.GetHashCode();
        hashCode = (hashCode * 23) + gridIndex.GetHashCode();
        hashCode = (hashCode * 23) + (sql?.GetHashCode() ?? 0);
        hashCode = (hashCode * 23) + (type?.GetHashCode() ?? 0);
        hashCode = (hashCode * 23) + otherTypesHash;
        hashCode = (hashCode * 23) + (connectionString == null ? 0 : connectionStringComparer.GetHashCode(connectionString));
        hashCode = (hashCode * 23) + (parametersType?.GetHashCode() ?? 0);
    }
}
