import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const REAL_DIR = path.join(ROOT, 'research', 'real_code')
const PROMPTS_DIR = path.join(ROOT, 'research', 'prompts')
const AI_DIR = path.join(ROOT, 'research', 'ai_generated')
const OUT_FILE = path.join(ROOT, 'public', 'data', 'dataset.json')

function extractPromptDetails(promptFile) {
  const fullPath = path.join(PROMPTS_DIR, promptFile)
  if (!fs.existsSync(fullPath)) {
    return { promptSpec: '', promptFull: '' }
  }
  const raw = fs.readFileSync(fullPath, 'utf8')
  const specMatch = raw.match(/### Specification\s*\n([\s\S]*?)(?:\n### Requirements|\n## Output Rules|$)/)
  const promptSpec = specMatch
    ? specMatch[1].replace(/\s*\n\s*/g, ' ').replace(/\s{2,}/g, ' ').trim()
    : ''

  const instrMatch = raw.match(/## Instructions\s*\n([\s\S]*?)(?:\n## Output Rules|$)/)
  const promptFull = instrMatch ? instrMatch[1].trim() : raw.trim()

  return { promptSpec, promptFull }
}

const MODEL_LABELS = {
  'claude-opus-5.5': 'Claude Opus 5.5',
  'claude-sonnet-5.5': 'Claude Sonnet 5.5',
  'gpt-6.2': 'GPT-6.2',
  'gpt-5.6': 'GPT-5.6',
  'gemini-4': 'Gemini 4',
  'grok-4.7': 'Grok 4.7',
}

function formatModelName(slug) {
  if (MODEL_LABELS[slug]) return MODEL_LABELS[slug]
  return slug
    .split(/[-_]+/)
    .map((part) => (/^\d/.test(part) ? part : part.charAt(0).toUpperCase() + part.slice(1)))
    .join(' ')
}

export function buildDataset({ writeDisk = true } = {}) {
  const manifestPath = path.join(REAL_DIR, 'manifest.json')
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
  const byId = new Map(manifest.map((entry) => [entry.id, entry]))

  const languageTotals = {}
  const languageMeta = {}
  for (const entry of manifest) {
    languageTotals[entry.language] = (languageTotals[entry.language] || 0) + 1
    if (!languageMeta[entry.language]) {
      languageMeta[entry.language] = {
        id: entry.language,
        label: entry.language_display,
        ext: entry.ext,
      }
    }
  }

  const pairs = []
  const modelsFound = new Set()

  if (fs.existsSync(AI_DIR)) {
    const modelDirs = fs
      .readdirSync(AI_DIR, { withFileTypes: true })
      .filter((d) => d.isDirectory())

    for (const dir of modelDirs) {
      const modelSlug = dir.name
      const modelLabel = formatModelName(modelSlug)
      const modelPath = path.join(AI_DIR, modelSlug)
      const files = fs.readdirSync(modelPath)

      for (const fn of files) {
        if (fn.startsWith('.')) continue
        const id = path.parse(fn).name
        const meta = byId.get(id)
        if (!meta) continue

        const realPath = path.join(REAL_DIR, meta.real_code_file)
        const aiPath = path.join(modelPath, fn)
        if (!fs.existsSync(realPath)) continue

        const realCode = fs.readFileSync(realPath, 'utf8')
        const aiCode = fs.readFileSync(aiPath, 'utf8')
        if (!aiCode.trim()) continue

        const { promptSpec, promptFull } = extractPromptDetails(meta.prompt_file)

        modelsFound.add(modelLabel)
        pairs.push({
          id: `${meta.id}__${modelSlug}`,
          snippetId: meta.id,
          language: meta.language,
          languageDisplay: meta.language_display,
          ext: meta.ext,
          title: meta.title,
          functionName: meta.function_name,
          promptSpec,
          promptFull,
          realCode,
          aiCode,
          modelSlug,
          modelName: modelLabel,
          repo: meta.repo,
          license: meta.license,
          commitSha: meta.commit_sha,
          commitDateIso: meta.commit_date_iso,
          commitAuthor: meta.commit_author,
          filePath: meta.file_path,
        })
      }
    }
  }

  const readyByLanguage = {}
  for (const p of pairs) {
    readyByLanguage[p.language] = (readyByLanguage[p.language] || 0) + 1
  }

  const languages = Object.values(languageMeta).map((l) => ({
    ...l,
    totalPrompts: languageTotals[l.id] || 0,
    readyPairs: readyByLanguage[l.id] || 0,
  }))

  const payload = {
    generatedAt: new Date().toISOString(),
    totalReadyPairs: pairs.length,
    models: Array.from(modelsFound).sort(),
    languages,
    pairs,
  }

  if (writeDisk) {
    fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true })
    fs.writeFileSync(OUT_FILE, JSON.stringify(payload))
  }

  return payload
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const data = buildDataset({ writeDisk: true })
  console.log(
    `[meat-proxy] synced ${data.totalReadyPairs} ready pairs across ${data.models.length} model(s)`
  )
}
