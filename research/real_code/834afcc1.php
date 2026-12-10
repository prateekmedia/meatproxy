protected function send(string $message): void
{
    $ch = curl_init();
    $url = self::BOT_API . $this->apiKey . '/SendMessage';
    curl_setopt($ch, CURLOPT_URL, $url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query([
        'text' => $message,
        'chat_id' => $this->channel,
        'parse_mode' => $this->parseMode,
        'disable_web_page_preview' => $this->disableWebPagePreview,
        'disable_notification' => $this->disableNotification,
    ]));

    $result = Curl\Util::execute($ch);
    if (!is_string($result)) {
        throw new RuntimeException('Telegram API error. Description: No response');
    }
    $result = json_decode($result, true);

    if ($result['ok'] === false) {
        throw new RuntimeException('Telegram API error. Description: ' . $result['description']);
    }
}
