public function locale(string $locale = null, ...$fallbackLocales)
{
    if ($locale === null) {
        return $this->getTranslatorLocale();
    }

    if (!$this->localTranslator || $this->getTranslatorLocale($this->localTranslator) !== $locale) {
        $translator = Translator::get($locale);

        if (!empty($fallbackLocales)) {
            $translator->setFallbackLocales($fallbackLocales);

            foreach ($fallbackLocales as $fallbackLocale) {
                $messages = Translator::get($fallbackLocale)->getMessages();

                if (isset($messages[$fallbackLocale])) {
                    $translator->setMessages($fallbackLocale, $messages[$fallbackLocale]);
                }
            }
        }

        $this->setLocalTranslator($translator);
    }

    return $this;
}
