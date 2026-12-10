import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft,
  Volume2,
  VolumeX,
  Flame,
  FileText,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Sun,
  Moon,
  Clock,
} from 'lucide-react'
import type {
  AnswerResponse,
  GameSessionStart,
  GameSummary,
  PublicRound,
  Side,
} from '../types'
import { highlightLines } from '../utils/highlight'
import { computeLineDiffFlags } from '../utils/diff'
import { soundEngine } from '../audio/soundEngine'
import { submitAnswer } from '../game/engine'
import { CodePanel } from './CodePanel'

interface GameArenaProps {
  session: GameSessionStart
  isMixed: boolean
  muted: boolean
  theme: 'light' | 'dark'
  onToggleMute: () => void
  onToggleTheme: () => void
  onExit: () => void
  onFinish: (summary: GameSummary) => void
}

export function GameArena({
  session,
  isMixed,
  muted,
  theme,
  onToggleMute,
  onToggleTheme,
  onExit,
  onFinish,
}: GameArenaProps) {
  const [round, setRound] = useState<PublicRound>(session.round)
  const [chosenSide, setChosenSide] = useState<Side | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [answer, setAnswer] = useState<AnswerResponse | null>(null)
  const [outcomes, setOutcomes] = useState<boolean[]>([])
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [showFullPrompt, setShowFullPrompt] = useState(false)
  const [runStartMs] = useState(() => Date.now())
  const [totalElapsedMs, setTotalElapsedMs] = useState(0)

  const leftScrollRef = useRef<HTMLDivElement | null>(null)
  const rightScrollRef = useRef<HTMLDivElement | null>(null)
  const scrollLeaderRef = useRef<Side | null>(null)
  const scrollReleaseTimerRef = useRef<number | null>(null)

  const revealed = answer !== null
  const isCorrect = answer?.correct ?? false

  const leftLines = useMemo(
    () => highlightLines(round.leftCode, round.language),
    [round]
  )
  const rightLines = useMemo(
    () => highlightLines(round.rightCode, round.language),
    [round]
  )
  const diffFlags = useMemo(
    () => computeLineDiffFlags(round.leftCode, round.rightCode),
    [round]
  )

  useEffect(() => {
    setShowFullPrompt(false)
    if (leftScrollRef.current) leftScrollRef.current.scrollTop = 0
    if (rightScrollRef.current) rightScrollRef.current.scrollTop = 0
  }, [round.roundIndex])

  useEffect(() => {
    const id = window.setInterval(() => {
      setTotalElapsedMs(Date.now() - runStartMs)
    }, 100)
    return () => window.clearInterval(id)
  }, [runStartMs])

  const handlePick = (side: Side) => {
    if (revealed || submitting) return
    setSubmitting(true)
    setChosenSide(side)

    try {
      const data = submitAnswer(session.sessionId, round.roundIndex, side)
      setAnswer(data)
      setScore(data.score)
      setStreak(data.streak)
      setOutcomes((prev) => [...prev, data.correct])

      if (data.correct) {
        soundEngine.playStampCorrect(data.streak)
      } else {
        soundEngine.playStampWrong()
      }
    } catch {
      setChosenSide(null)
    } finally {
      setSubmitting(false)
    }
  }

  const handleNext = () => {
    if (!answer) return
    soundEngine.playClick()
    if (answer.summary) {
      soundEngine.playFanfare(answer.summary.correct, answer.summary.total)
      onFinish(answer.summary)
    } else if (answer.nextRound) {
      const next = answer.nextRound
      setAnswer(null)
      setChosenSide(null)
      setRound(next)
    }
  }

  const handleNextRef = useRef<() => void>(() => {})
  handleNextRef.current = handleNext

  useEffect(() => {
    if (!revealed) return
    const id = window.setTimeout(() => {
      handleNextRef.current()
    }, 1800)
    return () => window.clearTimeout(id)
  }, [revealed, round.roundIndex])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      if (!revealed && !submitting) {
        if (e.key === '1' || e.key === 'ArrowLeft') {
          e.preventDefault()
          handlePick('left')
        } else if (e.key === '2' || e.key === 'ArrowRight') {
          e.preventDefault()
          handlePick('right')
        }
      } else if (revealed && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault()
        handleNext()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  const claimScrollLeader = (side: Side) => {
    scrollLeaderRef.current = side
    if (scrollReleaseTimerRef.current !== null) {
      window.clearTimeout(scrollReleaseTimerRef.current)
      scrollReleaseTimerRef.current = null
    }
  }

  const handleScroll = (source: Side) => {
    if (scrollLeaderRef.current && scrollLeaderRef.current !== source) return
    scrollLeaderRef.current = source

    const src = source === 'left' ? leftScrollRef.current : rightScrollRef.current
    const dst = source === 'left' ? rightScrollRef.current : leftScrollRef.current
    if (!src || !dst) return

    const srcMax = src.scrollHeight - src.clientHeight
    const dstMax = dst.scrollHeight - dst.clientHeight
    if (srcMax > 0 && dstMax > 0) {
      dst.scrollTop = (src.scrollTop / srcMax) * dstMax
    }

    if (scrollReleaseTimerRef.current !== null) {
      window.clearTimeout(scrollReleaseTimerRef.current)
    }
    scrollReleaseTimerRef.current = window.setTimeout(() => {
      scrollLeaderRef.current = null
      scrollReleaseTimerRef.current = null
    }, 120)
  }

  return (
    <div className="arena-shell">
      <header className="arena-topbar">
        <div className="arena-left">
          <button
            type="button"
            className="hud-icon-btn"
            onClick={() => {
              soundEngine.playClick()
              onExit()
            }}
            aria-label="Back to home"
            title="Back to home"
          >
            <ArrowLeft size={16} />
          </button>

          <div
            className="progress-hud"
            aria-label={`Round ${round.roundIndex + 1} of ${session.totalRounds}`}
          >
            <span className="round-counter">
              <strong>{round.roundIndex + 1}</strong>
              <span>/{session.totalRounds}</span>
            </span>
            <div className="progress-pips">
              {Array.from({ length: session.totalRounds }, (_, i) => {
                const outcome = outcomes[i]
                let cls = 'pip'
                if (outcome !== undefined) cls += outcome ? ' pip-correct' : ' pip-wrong'
                else if (i === round.roundIndex) cls += ' pip-active'
                return <span key={i} className={cls} />
              })}
            </div>
          </div>
        </div>

        <div className="arena-right">
          {streak >= 2 && (
            <div key={streak} className="streak-badge">
              <Flame size={13} />
              <span>{streak}×</span>
            </div>
          )}
          <div className="timer-chip" title="Total time">
            <Clock size={13} />
            <span>{(totalElapsedMs / 1000).toFixed(1)}s</span>
          </div>
          <div className="score-chip" title="Score">
            <strong>{score}</strong>/{session.totalRounds}
          </div>
          <div className="hud-tools">
            <button
              type="button"
              className="hud-icon-btn"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button
              type="button"
              className="hud-icon-btn"
              onClick={onToggleMute}
              aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
              title={muted ? 'Unmute sound effects' : 'Mute sound effects'}
            >
              {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            </button>
          </div>
        </div>
      </header>

      <div className="prompt-card">
        <div className="prompt-card-top">
          <div className="prompt-strip-main">
            {isMixed && <span className="task-badge">{round.languageDisplay}</span>}
            <strong className="task-fn">{round.functionName}()</strong>
            <span className="task-desc">{round.promptSpec || round.title}</span>
          </div>
          {round.promptFull && (
            <button
              type="button"
              className="prompt-toggle-btn"
              onClick={() => {
                soundEngine.playClick()
                setShowFullPrompt((v) => !v)
              }}
            >
              <FileText size={13} />
              <span>{showFullPrompt ? 'Hide' : 'Prompt'}</span>
              {showFullPrompt ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            </button>
          )}
        </div>
        {showFullPrompt && round.promptFull && (
          <pre className="prompt-drawer">{round.promptFull}</pre>
        )}
      </div>

      <main key={round.roundIndex} className="diff-stage round-enter">
        <CodePanel
          side="left"
          lines={leftLines}
          flags={diffFlags.left}
          answer={answer}
          chosenSide={chosenSide}
          submitting={submitting}
          scrollRef={leftScrollRef}
          onClaimScroll={claimScrollLeader}
          onScroll={handleScroll}
          onPick={handlePick}
        />
        <CodePanel
          side="right"
          lines={rightLines}
          flags={diffFlags.right}
          answer={answer}
          chosenSide={chosenSide}
          submitting={submitting}
          scrollRef={rightScrollRef}
          onClaimScroll={claimScrollLeader}
          onScroll={handleScroll}
          onPick={handlePick}
        />
      </main>

      {revealed && answer && (
        <div className={`verdict-dock ${isCorrect ? 'is-correct' : 'is-wrong'}`}>
          <div className="verdict-dock-left">
            <span className="verdict-dock-pill">
              {isCorrect ? 'Spot on!' : 'Fooled!'}
            </span>
            <span className="verdict-dock-text">
              {isCorrect
                ? `You spotted ${answer.reveal.modelName}.`
                : `That was Human Code from ${answer.reveal.repo}.`}
            </span>
          </div>

          <button type="button" className="verdict-next-btn" onClick={handleNext}>
            <span>{answer.summary ? 'See final score' : 'Next round'}</span>
            <ArrowRight size={16} />
          </button>

          <div key={round.roundIndex} className="verdict-auto-bar" aria-hidden="true" />
        </div>
      )}
    </div>
  )
}
