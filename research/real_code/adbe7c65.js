table(src) {
  const cap = this.rules.block.table.exec(src);
  if (cap) {
    const item = {
      type: 'table',
      header: splitCells(cap[1]).map(c => { return { text: c }; }),
      align: cap[2].replace(/^ *|\| *$/g, '').split(/ *\| */),
      rows: cap[3] ? cap[3].replace(/\n[ \t]*$/, '').split('\n') : []
    };

    if (item.header.length === item.align.length) {
      item.raw = cap[0];

      let l = item.align.length;
      let i, j, k, row;
      for (i = 0; i < l; i++) {
        if (/^ *-+: *$/.test(item.align[i])) {
          item.align[i] = 'right';
        } else if (/^ *:-+: *$/.test(item.align[i])) {
          item.align[i] = 'center';
        } else if (/^ *:-+ *$/.test(item.align[i])) {
          item.align[i] = 'left';
        } else {
          item.align[i] = null;
        }
      }

      l = item.rows.length;
      for (i = 0; i < l; i++) {
        item.rows[i] = splitCells(item.rows[i], item.header.length).map(c => { return { text: c }; });
      }

      // parse child tokens inside headers and cells

      // header child tokens
      l = item.header.length;
      for (j = 0; j < l; j++) {
        item.header[j].tokens = [];
        this.lexer.inlineTokens(item.header[j].text, item.header[j].tokens);
      }

      // cell child tokens
      l = item.rows.length;
      for (j = 0; j < l; j++) {
        row = item.rows[j];
        for (k = 0; k < row.length; k++) {
          row[k].tokens = [];
          this.lexer.inlineTokens(row[k].text, row[k].tokens);
        }
      }

      return item;
    }
  }
}
