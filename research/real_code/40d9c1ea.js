function extract() {
    var authors = {};
    fs.readdirSync(localeDir).forEach(function (locale) {
        var content = fs.readFileSync(path.join(localeDir, locale), {encoding: 'utf-8'}),
            localeCode = locale.split('.')[0],
            localeAuthors = [];
        content.split('\n').forEach(function (line) {
            var match = line.match(/^\/\/! author.*github[.]com\/(.*)$/);
            if (match !== null) {
                // console.log("  ", line);
                localeAuthors.push(match[1]);
            }
        });
        if (localeAuthors.length === 0) {
            // use to debug
            content.split('\n').forEach(function (line) {
                var match = line.match(/^\/\/! author(.*)$/);
                if (match !== null) {
                    localeAuthors.push('---' + match[1]);
                }
            });
            console.log(localeCode, localeAuthors);
        } else {
            authors[localeCode] = localeAuthors;
        }
    });
    return authors;
}
