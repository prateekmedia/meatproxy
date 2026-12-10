public void NewValue(object value)
{
    var dimension = _destination.Rank - 1;
    var changedDimension = false;
    while (_indices[dimension] == _destination.GetLength(dimension))
    {
        _indices[dimension] = 0;
        dimension--;
        if (dimension < 0)
        {
            throw new InvalidOperationException("Not enough room in destination array " + _destination);
        }
        _indices[dimension]++;
        changedDimension = true;
    }
    _destination.SetValue(value, _indices);
    if (changedDimension)
    {
        _indices[dimension + 1]++;
    }
    else
    {
        _indices[dimension]++;
    }
}
