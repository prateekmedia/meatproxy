private function buildRegexForRoute(array $routeData): array
{
    $regex = '';
    $variables = [];
    foreach ($routeData as $part) {
        if (is_string($part)) {
            $regex .= preg_quote($part, '~');
            continue;
        }

        [$varName, $regexPart] = $part;

        if (isset($variables[$varName])) {
            throw new BadRouteException(sprintf(
                'Cannot use the same placeholder "%s" twice',
                $varName
            ));
        }

        if ($this->regexHasCapturingGroups($regexPart)) {
            throw new BadRouteException(sprintf(
                'Regex "%s" for parameter "%s" contains a capturing group',
                $regexPart,
                $varName
            ));
        }

        $variables[$varName] = $varName;
        $regex .= '(' . $regexPart . ')';
    }

    return [$regex, $variables];
}
