def write(self, s):
    """Replaces internal `message_id`'s text with `s`."""
    if not s:
        s = "..."
    s = s.replace('\r', '').strip()
    if s == self.text:
        return  # avoid duplicate message Bot error
    message_id = self.message_id
    if message_id is None:
        return
    self.text = s
    try:
        future = self.submit(
            self.session.post, self.API + '%s/editMessageText' % self.token,
            data={'text': '`' + s + '`', 'chat_id': self.chat_id,
                  'message_id': message_id, 'parse_mode': 'MarkdownV2'})
    except Exception as e:
        tqdm_auto.write(str(e))
    else:
        return future
