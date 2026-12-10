public override bool Read()
{
    try
    {
        bool success;

        switch (_bsonReaderState)
        {
            case BsonReaderState.Normal:
                success = ReadNormal();
                break;
            case BsonReaderState.ReferenceStart:
            case BsonReaderState.ReferenceRef:
            case BsonReaderState.ReferenceId:
                success = ReadReference();
                break;
            case BsonReaderState.CodeWScopeStart:
            case BsonReaderState.CodeWScopeCode:
            case BsonReaderState.CodeWScopeScope:
            case BsonReaderState.CodeWScopeScopeObject:
            case BsonReaderState.CodeWScopeScopeEnd:
                success = ReadCodeWScope();
                break;
            default:
                throw JsonReaderException.Create(this, "Unexpected state: {0}".FormatWith(CultureInfo.InvariantCulture, _bsonReaderState));
        }

        if (!success)
        {
            SetToken(JsonToken.None);
            return false;
        }

        return true;
    }
    catch (EndOfStreamException)
    {
        SetToken(JsonToken.None);
        return false;
    }
}
