public function __construct($serverData = null, array $extraFields = null)
{
    if (null === $serverData) {
        $this->serverData = &$_SERVER;
    } elseif (is_array($serverData) || $serverData instanceof \ArrayAccess) {
        $this->serverData = $serverData;
    } else {
        throw new \UnexpectedValueException('$serverData must be an array or object implementing ArrayAccess.');
    }

    if (isset($this->serverData['UNIQUE_ID'])) {
        $this->extraFields['unique_id'] = 'UNIQUE_ID';
    }

    if (null !== $extraFields) {
        if (isset($extraFields[0])) {
            foreach (array_keys($this->extraFields) as $fieldName) {
                if (!in_array($fieldName, $extraFields)) {
                    unset($this->extraFields[$fieldName]);
                }
            }
        } else {
            $this->extraFields = $extraFields;
        }
    }
}
