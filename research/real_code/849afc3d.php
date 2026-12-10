public function resetMessages($locale = null)
{
    if ($locale === null) {
        $this->messages = [];

        return true;
    }

    foreach ($this->getDirectories() as $directory) {
        $data = @include sprintf('%s/%s.php', rtrim($directory, '\\/'), $locale);

        if ($data !== false) {
            $this->messages[$locale] = $data;
            $this->addResource('array', $this->messages[$locale], $locale);

            return true;
        }
    }

    return false;
}
