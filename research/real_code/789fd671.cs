private void ResolveSql()
{
    if (_dataSeq != _builder._seq)
    {
        var p = new DynamicParameters(_initParams);

        rawSql = _sql;

        foreach (var pair in _builder._data)
        {
            rawSql = rawSql.Replace("/**" + pair.Key + "**/", pair.Value.ResolveClauses(p));
        }
        parameters = p;

        // replace all that is left with empty
        rawSql = _regex.Replace(rawSql, "");

        _dataSeq = _builder._seq;
    }
}
