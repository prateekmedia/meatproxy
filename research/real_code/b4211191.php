public function __wakeup()
{
    if (get_parent_class() && method_exists(parent::class, '__wakeup')) {
        // @codeCoverageIgnoreStart
        try {
            parent::__wakeup();
        } catch (Throwable $exception) {
            // FatalError occurs when calling msgpack_unpack() in PHP 7.4 or later.
            ['date' => $date, 'timezone' => $timezone] = $this->dumpDateProperties;
            parent::__construct($date, unserialize($timezone));
        }
        // @codeCoverageIgnoreEnd
    }

    $this->constructedObjectId = spl_object_hash($this);

    if (isset($this->dumpLocale)) {
        $this->locale($this->dumpLocale);
        $this->dumpLocale = null;
    }

    $this->cleanupDumpProperties();
}
