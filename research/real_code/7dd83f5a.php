private static function writeToFile(string $path, string $content): void
{
    $directory = dirname($path);

    if (! self::createDirectoryIfNeeded($directory) || ! is_writable($directory)) {
        throw new RuntimeException('The cache directory is not writable "' . $directory . '"');
    }

    set_error_handler(self::$emptyErrorHandler);

    $tmpFile = $path . '.tmp';

    if (file_put_contents($tmpFile, $content, LOCK_EX) === false) {
        restore_error_handler();

        return;
    }

    chmod($tmpFile, self::FILE_PERMISSIONS);

    if (! rename($tmpFile, $path)) {
        unlink($tmpFile);
    }

    restore_error_handler();
}
