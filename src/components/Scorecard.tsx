import { useState } from 'react'
import {
  RotateCcw,
  Grid,
  Trophy,
  Copy,
  Check,
  Clock,
  Flame,
  Target,
} from 'lucide-react'
import type { GameSummary } from '../types'
import { soundEngine } from '../audio/soundEngine'
import { BrandLogo } from './BrandLogo'

interface ScorecardProps {
  summary: GameSummary
  onPlayAgain: () => void
  onBackToLobby: () => void
}

export function Scorecard({
  summary,
  onPlayAgain,
  onBackToLobby,
}: ScorecardProps) {
  const [copied, setCopied] = useState(false)

  const { total, correct, accuracy, bestStreak, totalElapsedMs, outcomes } = summary
  const totalTimeLabel = formatTotalTime(totalElapsedMs)
  const rank = getRank(correct, total)

  const todayLabel = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date())

  const handleCopyShare = async () => {
    soundEngine.playClick()
    const grid = outcomes.map((ok) => (ok ? '🟩' : '🟥')).join('')
    const text = [
      `meatproxy. ${correct}/${total} (${accuracy}%) · ${rank.title}`,
      '',
      grid,
      '',
      `⏱ ${totalTimeLabel} · 🔥 ${bestStreak} best streak`,
    ].join('\n')

    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  }

  return (
    <div className="scorecard-shell">
      <div className="scorecard-wrap">
        <div className="share-poster-stage">
          <div className="share-poster-layer poster-yellow" aria-hidden="true" />
          <div className="share-poster-layer poster-pink" aria-hidden="true" />

          <section className="share-poster" aria-label="Final score summary card">
            <div className="poster-noise" aria-hidden="true" />

            <div className="poster-header">
              <BrandLogo compact onDark />
              <div className="poster-meta">
                <span>{todayLabel}</span>
              </div>
            </div>

            <div className="poster-hero">
              <div className="poster-rank-col">
                <div className="poster-tier-badge">
                  <Trophy size={14} />
                  <span>{rank.badge}</span>
                </div>
                <h1>{rank.title}</h1>
                <p>{rank.subtitle}</p>
              </div>

              <div className="poster-score-card">
                <div className="poster-score-fraction">
                  <span className="poster-score-main">{correct}</span>
                  <span className="poster-score-total">/{total}</span>
                </div>
                <div className="poster-score-sub">SPOTTED</div>
              </div>
            </div>

            <div className="poster-run-strip" aria-label="Round by round results">
              {outcomes.map((ok, i) => (
                <div
                  key={i}
                  className={`run-tile ${ok ? 'is-ok' : 'is-miss'}`}
                  aria-label={`Round ${i + 1}: ${ok ? 'Correct' : 'Missed'}`}
                />
              ))}
            </div>

            <div className="poster-metrics">
              <div className="poster-metric">
                <div className="poster-metric-head">
                  <Target size={14} />
                  <span>Accuracy</span>
                </div>
                <strong>{accuracy}%</strong>
              </div>
              <div className="poster-metric">
                <div className="poster-metric-head">
                  <Clock size={14} />
                  <span>Total time</span>
                </div>
                <strong>{totalTimeLabel}</strong>
              </div>
              <div className="poster-metric">
                <div className="poster-metric-head">
                  <Flame size={14} />
                  <span>Best streak</span>
                </div>
                <strong>{bestStreak}×</strong>
              </div>
            </div>
          </section>
        </div>

        <div className="scorecard-actions">
          <button
            type="button"
            className={`btn-share-copy ${copied ? 'is-copied' : ''}`}
            onClick={handleCopyShare}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            <span>{copied ? 'Copied!' : 'Share result'}</span>
          </button>
          <button
            type="button"
            className="btn-violet"
            onClick={() => {
              soundEngine.playRoundStart()
              onPlayAgain()
            }}
          >
            <RotateCcw size={16} />
            <span>Play again</span>
          </button>
          <button
            type="button"
            className="btn-outline"
            onClick={() => {
              soundEngine.playClick()
              onBackToLobby()
            }}
          >
            <Grid size={16} />
            <span>Back to home</span>
          </button>
        </div>
      </div>
    </div>
  )
}

function getRank(score: number, total: number): { title: string, subtitle: string, badge: string } {
  const pct = total > 0 ? score / total : 0
  if (pct >= 0.9) {
    return {
      title: 'LGTM? Never.',
      subtitle: 'You can smell an AI docstring before the diff finishes loading.',
      badge: 'S-TIER',
    }
  }
  if (pct >= 0.7) {
    return {
      title: 'Certified Slop Sniffer',
      subtitle: 'Sharp forensic eye. Only the sneakiest proxies slipped past.',
      badge: 'A-TIER',
    }
  }
  if (pct >= 0.5) {
    return {
      title: 'Turing Tested',
      subtitle: 'Right on the borderline, half human, half machine.',
      badge: 'B-TIER',
    }
  }
  return {
    title: 'Fooled by the Proxy',
    subtitle: 'The models blended right in. Time for another round at the diff board.',
    badge: 'C-TIER',
  }
}

function formatTotalTime(totalMs: number): string {
  const totalSec = totalMs / 1000
  if (totalSec < 60) return `${totalSec.toFixed(1)}s`
  const mins = Math.floor(totalSec / 60)
  const rem = (totalSec % 60).toFixed(0).padStart(2, '0')
  return `${mins}m ${rem}s`
}
