import type {
  AnswerResponse,
  GameSessionStart,
  LobbyMeta,
  PublicRound,
  Side,
} from '../types'

interface InternalPair {
  id: string
  language: string
  languageDisplay: string
  title: string
  functionName: string
  promptSpec: string
  promptFull: string
  realCode: string
  aiCode: string
  modelName: string
  repo: string
  license: string
  commitSha: string
  commitDateIso: string
}

interface InternalDataset {
  totalReadyPairs: number
  models: string[]
  languages: LobbyMeta['languages']
  pairs: InternalPair[]
}

interface InternalRound {
  pair: InternalPair
  aiSide: Side
  leftCode: string
  rightCode: string
}

interface InternalSession {
  sessionId: string
  startedAtMs: number
  currentIndex: number
  rounds: InternalRound[]
  score: number
  streak: number
  bestStreak: number
  outcomes: boolean[]
  finished: boolean
}

const MASK_KEY = [0x5a, 0x3c, 0x91, 0xe7, 0x24, 0xb8, 0x6f, 0x13]

let loadedDataset: InternalDataset | null = null
let activeSession: InternalSession | null = null

export async function getLobbyMeta(): Promise<LobbyMeta> {
  const dataset = await ensureDataset()
  return {
    totalReadyPairs: dataset.totalReadyPairs,
    models: [...dataset.models],
    languages: dataset.languages.map((l) => ({ ...l })),
  }
}

export async function startSession(language: string | 'all'): Promise<GameSessionStart> {
  const dataset = await ensureDataset()
  const pool =
    language === 'all'
      ? dataset.pairs
      : dataset.pairs.filter((p) => p.language === language)

  if (pool.length === 0) {
    throw new Error('No ready pairs available for this selection.')
  }

  const count = Math.min(10, pool.length)
  const picked = secureShuffle(pool).slice(0, count)
  const rounds: InternalRound[] = picked.map((pair) => {
    const aiSide: Side = secureRandomInt(2) === 0 ? 'left' : 'right'
    return {
      pair,
      aiSide,
      leftCode: aiSide === 'left' ? pair.aiCode : pair.realCode,
      rightCode: aiSide === 'right' ? pair.aiCode : pair.realCode,
    }
  })

  const sessionId = randomSessionId()
  activeSession = {
    sessionId,
    startedAtMs: Date.now(),
    currentIndex: 0,
    rounds,
    score: 0,
    streak: 0,
    bestStreak: 0,
    outcomes: [],
    finished: false,
  }

  return {
    sessionId,
    totalRounds: rounds.length,
    round: sanitizeRound(rounds[0], 0),
  }
}

export function submitAnswer(
  sessionId: string,
  roundIndex: number,
  side: Side
): AnswerResponse {
  const session = activeSession
  if (!session || session.sessionId !== sessionId) {
    throw new Error('Game session not found.')
  }

  if (session.finished || roundIndex !== session.currentIndex) {
    throw new Error('Round already answered or out of order.')
  }

  const current = session.rounds[session.currentIndex]
  const correct = side === current.aiSide

  if (correct) {
    session.score += 1
    session.streak += 1
    if (session.streak > session.bestStreak) {
      session.bestStreak = session.streak
    }
  } else {
    session.streak = 0
  }

  session.outcomes.push(correct)
  session.currentIndex += 1

  const totalElapsedMs = Date.now() - session.startedAtMs
  const isFinished = session.currentIndex >= session.rounds.length
  if (isFinished) {
    session.finished = true
  }

  return {
    correct,
    aiSide: current.aiSide,
    score: session.score,
    streak: session.streak,
    bestStreak: session.bestStreak,
    totalElapsedMs,
    reveal: {
      repo: current.pair.repo,
      license: current.pair.license,
      commitSha: current.pair.commitSha,
      commitDateIso: current.pair.commitDateIso,
      modelName: current.pair.modelName,
    },
    nextRound: isFinished
      ? null
      : sanitizeRound(session.rounds[session.currentIndex], session.currentIndex),
    summary: isFinished
      ? {
          total: session.rounds.length,
          correct: session.score,
          accuracy: Math.round((session.score / session.rounds.length) * 100),
          bestStreak: session.bestStreak,
          totalElapsedMs,
          outcomes: [...session.outcomes],
        }
      : null,
  }
}

async function ensureDataset(): Promise<InternalDataset> {
  if (loadedDataset) return loadedDataset

  const base = import.meta.env.BASE_URL || './'
  const url = `${base.endsWith('/') ? base : `${base}/`}data/specimens.bin`
  const res = await fetch(url, { cache: 'no-store' })
  if (!res.ok) throw new Error('Could not load game data.')

  const masked = new Uint8Array(await res.arrayBuffer())
  const unmasked = new Uint8Array(masked.length)
  for (let i = 0; i < masked.length; i++) {
    unmasked[i] = masked[i] ^ MASK_KEY[i % MASK_KEY.length] ^ ((i * 31) & 0xff)
  }

  const jsonText = await gunzipBytes(unmasked)
  loadedDataset = JSON.parse(jsonText) as InternalDataset
  return loadedDataset
}

async function gunzipBytes(bytes: Uint8Array): Promise<string> {
  const stream = new Blob([bytes.buffer as ArrayBuffer])
    .stream()
    .pipeThrough(new DecompressionStream('gzip'))
  return await new Response(stream).text()
}

function secureShuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1)
    const tmp = copy[i]
    copy[i] = copy[j]
    copy[j] = tmp
  }
  return copy
}

function secureRandomInt(maxExclusive: number): number {
  const buf = new Uint32Array(1)
  crypto.getRandomValues(buf)
  return buf[0] % maxExclusive
}

function randomSessionId(): string {
  const bytes = new Uint8Array(12)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}

function sanitizeRound(round: InternalRound, roundIndex: number): PublicRound {
  return {
    roundIndex,
    language: round.pair.language,
    languageDisplay: round.pair.languageDisplay,
    functionName: round.pair.functionName,
    title: round.pair.title,
    promptSpec: round.pair.promptSpec,
    promptFull: round.pair.promptFull,
    leftCode: round.leftCode,
    rightCode: round.rightCode,
  }
}
