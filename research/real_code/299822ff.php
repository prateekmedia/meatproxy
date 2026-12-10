private function writingIsTimedOut(int $sent): bool
{
    // convert to ms
    if (0.0 == $this->writingTimeout) {
        return false;
    }

    if ($sent !== $this->lastSentBytes) {
        $this->lastWritingAt = microtime(true);
        $this->lastSentBytes = $sent;

        return false;
    } else {
        usleep(100);
    }

    if ((microtime(true) - $this->lastWritingAt) >= $this->writingTimeout) {
        $this->closeSocket();

        return true;
    }

    return false;
}
