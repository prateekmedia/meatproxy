async function generateVersionData() {
  const tag = `v${version}`

  const commit = childProcess
    .execSync('git rev-parse HEAD')
    .toString()
    .replace(/[\s\n]/g, '')

  const date =
    parseInt(
      childProcess
        .execSync('git show -s --format=%ct')
        .toString()
        .replace(/[\s\n]/g, ''),
      10
    ) * 1000

  const docsJSON = fs
    .readFileSync(path.resolve(process.cwd(), 'tmp/docs.json'))
    .toString()
  const docs = JSON.parse(docsJSON)
  const docsCategories = Object.keys(docs)
  const docsPages = docsCategories.reduce(
    (acc, category) => acc.concat(docs[category]),
    []
  )
  const docsKeys = docsPages.map(
    ({ urlId, category, title, description }, index) => ({
      urlId,
      category,
      title,
      description,
      key: index,
    })
  )

  const locales = (await listLocales()).map(generateLocale.bind(null, tag))

  return {
    tag,
    date,
    prerelease: Boolean(prereleaseRegExp.exec(tag)),
    commit,
    docsPages,
    docsKeys,
    docsCategories,
    locales,
    features,
  }
}
