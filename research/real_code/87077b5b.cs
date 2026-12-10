public override Task WriteToAsync(JsonWriter writer, CancellationToken cancellationToken, params JsonConverter[] converters)
{
    Task t = writer.WriteStartObjectAsync(cancellationToken);
    if (!t.IsCompletedSucessfully())
    {
        return AwaitProperties(t, 0, writer, cancellationToken, converters);
    }

    for (int i = 0; i < _properties.Count; i++)
    {
        t = _properties[i].WriteToAsync(writer, cancellationToken, converters);
        if (!t.IsCompletedSucessfully())
        {
            return AwaitProperties(t, i + 1, writer, cancellationToken, converters);
        }
    }

    return writer.WriteEndObjectAsync(cancellationToken);

    // Local functions, params renamed (capitalized) so as not to capture and allocate when calling async
    async Task AwaitProperties(Task task, int i, JsonWriter Writer, CancellationToken CancellationToken, JsonConverter[] Converters)
    {
        await task.ConfigureAwait(false);
        for (; i < _properties.Count; i++)
        {
            await _properties[i].WriteToAsync(Writer, CancellationToken, Converters).ConfigureAwait(false);
        }

        await Writer.WriteEndObjectAsync(CancellationToken).ConfigureAwait(false);
    }
}
