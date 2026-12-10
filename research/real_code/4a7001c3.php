private function createResource(callable $callback)
{
    $errors = [];
    \set_error_handler(static function ($_, $msg, $file, $line) use (&$errors): bool {
        $errors[] = [
            'message' => $msg,
            'file'    => $file,
            'line'    => $line
        ];
        return true;
    });

    try {
        $resource = $callback();
    } finally {
        \restore_error_handler();
    }

    if (!$resource) {
        $message = 'Error creating resource: ';
        foreach ($errors as $err) {
            foreach ($err as $key => $value) {
                $message .= "[$key] $value" . \PHP_EOL;
            }
        }
        throw new \RuntimeException(\trim($message));
    }

    return $resource;
}
