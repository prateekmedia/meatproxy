private bool TableExists(string name)
{
    string schemaName = null;

    name = name.Replace("[", "");
    name = name.Replace("]", "");

    if (name.IndexOf('.') > 0)
    {
        var parts = name.Split('.');
        if (parts.Length == 2)
        {
            schemaName = parts[0];
            name = parts[1];
        }
    }

    var builder = new StringBuilder("select 1 from INFORMATION_SCHEMA.TABLES where ");
    if (!string.IsNullOrEmpty(schemaName)) builder.Append("TABLE_SCHEMA = @schemaName AND ");
    builder.Append("TABLE_NAME = @name");

    return _connection.Query(builder.ToString(), new { schemaName, name }, _transaction).Count() == 1;
}
