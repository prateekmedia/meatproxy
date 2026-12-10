export type Side = 'left' | 'right'

export interface LanguageSummary {
  id: string
  label: string
  ext: string
  readyPairs: number
  totalPrompts: number
}

export interface LobbyMeta {
  totalReadyPairs: number
  models: string[]
  languages: LanguageSummary[]
}

export interface PublicRound {
  roundIndex: number
  language: string
  languageDisplay: string
  functionName: string
  title: string
  promptSpec: string
  promptFull: string
  leftCode: string
  rightCode: string
}

export interface GameSessionStart {
  sessionId: string
  totalRounds: number
  round: PublicRound
}

export interface RoundReveal {
  repo: string
  license: string
  commitSha: string
  commitDateIso: string
  modelName: string
}

export interface GameSummary {
  total: number
  correct: number
  accuracy: number
  bestStreak: number
  totalElapsedMs: number
  outcomes: boolean[]
}

export interface AnswerResponse {
  correct: boolean
  aiSide: Side
  score: number
  streak: number
  bestStreak: number
  totalElapsedMs: number
  reveal: RoundReveal
  nextRound: PublicRound | null
  summary: GameSummary | null
}
