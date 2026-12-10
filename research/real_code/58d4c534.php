private function writeToSocket(string $data): void
{
    $length = strlen($data);
    $sent = 0;
    $this->lastSentBytes = $sent;
    while ($this->isConnected() && $sent < $length) {
        if (0 == $sent) {
            $chunk = $this->fwrite($data);
        } else {
            $chunk = $this->fwrite(substr($data, $sent));
        }
        if ($chunk === false) {
            throw new \RuntimeException("Could not write to socket");
        }
        $sent += $chunk;
        $socketInfo = $this->streamGetMetadata();
        if (is_array($socketInfo) && $socketInfo['timed_out']) {
            throw new \RuntimeException("Write timed-out");
        }

        if ($this->writingIsTimedOut($sent)) {
            throw new \RuntimeException("Write timed-out, no data sent for `{$this->writingTimeout}` seconds, probably we got disconnected (sent $sent of $length)");
        }
    }
    if (!$this->isConnected() && $sent < $length) {
        throw new \RuntimeException("End-of-file reached, probably we got disconnected (sent $sent of $length)");
    }
}
