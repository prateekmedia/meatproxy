private function buildContent(array $record): string
{
    // Pushover has a limit of 512 characters on title and message combined.
    $maxMessageLength = 512 - strlen($this->title);

    $message = ($this->useFormattedMessage) ? $record['formatted'] : $record['message'];
    $message = Utils::substr($message, 0, $maxMessageLength);

    $timestamp = $record['datetime']->getTimestamp();

    $dataArray = [
        'token' => $this->token,
        'user' => $this->user,
        'message' => $message,
        'title' => $this->title,
        'timestamp' => $timestamp,
    ];

    if (isset($record['level']) && $record['level'] >= $this->emergencyLevel) {
        $dataArray['priority'] = 2;
        $dataArray['retry'] = $this->retry;
        $dataArray['expire'] = $this->expire;
    } elseif (isset($record['level']) && $record['level'] >= $this->highPriorityLevel) {
        $dataArray['priority'] = 1;
    }

    // First determine the available parameters
    $context = array_intersect_key($record['context'], $this->parameterNames);
    $extra = array_intersect_key($record['extra'], $this->parameterNames);

    // Least important info should be merged with subsequent info
    $dataArray = array_merge($extra, $context, $dataArray);

    // Only pass sounds that are supported by the API
    if (isset($dataArray['sound']) && !in_array($dataArray['sound'], $this->sounds)) {
        unset($dataArray['sound']);
    }

    return http_build_query($dataArray);
}
