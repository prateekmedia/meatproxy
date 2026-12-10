import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { fileURLToPath } from 'node:url'
import { buildDataset } from './sync-data.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const OUT_FILE = path.join(ROOT, 'public', 'data', 'specimens.bin')
const MASK_KEY = [0x5a, 0x3c, 0x91, 0xe7, 0x24, 0xb8, 0x6f, 0x13]

export function packSpecimens() {
  const dataset = buildDataset({ writeDisk: false })
  const raw = Buffer.from(JSON.stringify(dataset), 'utf8')
  const compressed = zlib.gzipSync(raw, { level: 9 })

  const masked = Buffer.allocUnsafe(compressed.length)
  for (let i = 0; i < compressed.length; i++) {
    masked[i] = compressed[i] ^ MASK_KEY[i % MASK_KEY.length] ^ ((i * 31) & 0xff)
  }

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true })
  fs.writeFileSync(OUT_FILE, masked)

  return {
    totalReadyPairs: dataset.totalReadyPairs,
    models: dataset.models.length,
    bytes: masked.length,
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const info = packSpecimens()
  console.log(
    `[meat-proxy] packed ${info.totalReadyPairs} pairs (${info.models} model(s)) -> public/data/specimens.bin (${(info.bytes / 1024).toFixed(1)} kB)`
  )
}
