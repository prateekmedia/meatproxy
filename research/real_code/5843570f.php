public function translatedFormat(string $format): string
{
    $replacements = static::getFormatsToIsoReplacements();
    $context = '';
    $isoFormat = '';
    $length = mb_strlen($format);

    for ($i = 0; $i < $length; $i++) {
        $char = mb_substr($format, $i, 1);

        if ($char === '\\') {
            $replacement = mb_substr($format, $i, 2);
            $isoFormat .= $replacement;
            $i++;

            continue;
        }

        if (!isset($replacements[$char])) {
            $replacement = preg_match('/^[A-Za-z]$/', $char) ? "\\$char" : $char;
            $isoFormat .= $replacement;
            $context .= $replacement;

            continue;
        }

        $replacement = $replacements[$char];

        if ($replacement === true) {
            static $contextReplacements = null;

            if ($contextReplacements === null) {
                $contextReplacements = [
                    'm' => 'MM',
                    'd' => 'DD',
                    't' => 'D',
                    'j' => 'D',
                    'N' => 'e',
                    'w' => 'e',
                    'n' => 'M',
                    'o' => 'YYYY',
                    'Y' => 'YYYY',
                    'y' => 'YY',
                    'g' => 'h',
                    'G' => 'H',
                    'h' => 'hh',
                    'H' => 'HH',
                    'i' => 'mm',
                    's' => 'ss',
                ];
            }

            $isoFormat .= '['.$this->rawFormat($char).']';
            $context .= $contextReplacements[$char] ?? ' ';

            continue;
        }

        if ($replacement instanceof Closure) {
            $replacement = '['.$replacement($this).']';
            $isoFormat .= $replacement;
            $context .= $replacement;

            continue;
        }

        $isoFormat .= $replacement;
        $context .= $replacement;
    }

    return $this->isoFormat($isoFormat, $context);
}
