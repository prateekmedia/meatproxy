import { useCallback, useEffect, useState } from 'react'
import { Moon } from 'lucide-react'
import type { GameSessionStart, GameSummary, LobbyMeta } from './types'
import { Lobby } from './components/Lobby'
import { GameArena } from './components/GameArena'
import { Scorecard } from './components/Scorecard'
import { BrandLogo } from './components/BrandLogo'
import { soundEngine } from './audio/soundEngine'
import { getLobbyMeta, startSession } from './game/engine'

type Screen = 'lobby' | 'playing' | 'scorecard'

interface ParsedRoute {
  screen: Screen
  lang: string | 'all'
}

export default function App() {
  const [meta, setMeta] = useState<LobbyMeta | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [screen, setScreen] = useState<Screen>(() => parseRoute(window.location.hash).screen)
  const [selectedLang, setSelectedLang] = useState<string | 'all'>(
    () => parseRoute(window.location.hash).lang
  )
  const [session, setSession] = useState<GameSessionStart | null>(null)
  const [summary, setSummary] = useState<GameSummary | null>(null)
  const [muted, setMuted] = useState(false)
  const [flashbang, setFlashbang] = useState<'off' | 'active' | 'exiting'>('off')
  const theme: 'light' | 'dark' = flashbang === 'active' ? 'light' : 'dark'

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark')
  }, [])

  const handleToggleTheme = () => {
    if (flashbang === 'off') {
      soundEngine.playFlashbang()
      setFlashbang('active')
    } else if (flashbang === 'active') {
      soundEngine.playRelief()
      setFlashbang('exiting')
      window.setTimeout(() => {
        setFlashbang('off')
      }, 520)
    }
  }

  const navigate = useCallback((nextScreen: Screen, lang: string | 'all', replace = false) => {
    const nextHash = buildHash(nextScreen, lang)
    if (window.location.hash !== nextHash) {
      const nextUrl = `${window.location.pathname}${window.location.search}${nextHash}`
      if (replace) {
        window.history.replaceState(null, '', nextUrl)
      } else {
        window.history.pushState(null, '', nextUrl)
      }
    }
    setSelectedLang(lang)
    setScreen(nextScreen)
  }, [])

  const loadMeta = useCallback(async () => {
    try {
      const data = await getLobbyMeta()
      setMeta(data)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load game data.')
    }
  }, [])

  useEffect(() => {
    void loadMeta()
  }, [loadMeta])

  const startQuiz = useCallback(
    async (langId: string | 'all', opts?: { replaceHistory?: boolean }) => {
      try {
        const nextSession = await startSession(langId)
        setSession(nextSession)
        setSummary(null)
        navigate('playing', langId, opts?.replaceHistory ?? false)
      } catch {
        navigate('lobby', 'all', true)
      }
    },
    [navigate]
  )

  useEffect(() => {
    if (!meta) return
    if (screen === 'playing' && !session) {
      void startQuiz(selectedLang, { replaceHistory: true })
    } else if (screen === 'scorecard' && !summary) {
      navigate('lobby', 'all', true)
    }
  }, [meta, screen, selectedLang, session, summary, startQuiz, navigate])

  useEffect(() => {
    const onRouteChange = () => {
      const parsed = parseRoute(window.location.hash)
      if (parsed.screen === 'playing') {
        void startQuiz(parsed.lang, { replaceHistory: true })
        return
      }
      if (parsed.screen === 'scorecard' && summary) {
        setSelectedLang(parsed.lang)
        setScreen('scorecard')
        return
      }
      setSelectedLang('all')
      setScreen('lobby')
    }

    window.addEventListener('hashchange', onRouteChange)
    window.addEventListener('popstate', onRouteChange)
    return () => {
      window.removeEventListener('hashchange', onRouteChange)
      window.removeEventListener('popstate', onRouteChange)
    }
  }, [startQuiz, summary])

  const handleToggleMute = () => {
    const next = !muted
    setMuted(next)
    soundEngine.setMuted(next)
    if (!next) soundEngine.playClick()
  }

  if (error) {
    return (
      <div className="loading-state">
        <h1>Could not load game data</h1>
        <p>{error}</p>
        <button type="button" className="btn-violet" onClick={() => void loadMeta()}>
          Retry
        </button>
      </div>
    )
  }

  if (!meta) {
    return (
      <div className="loading-state">
        <BrandLogo />
        <p>Loading rounds...</p>
      </div>
    )
  }

  const flashbangOverlay =
    flashbang !== 'off' ? (
      <div
        className={`flashbang-overlay ${flashbang === 'exiting' ? 'is-exiting' : 'is-active'}`}
        role="dialog"
        aria-modal="true"
        aria-label="Light mode flashbang"
      >
        <div className="flashbang-stage">
          <div className="flashbang-shockwave" aria-hidden="true" />
          <div className="flashbang-title-card" aria-hidden="true">
            <span className="fb-rule" />
            <div className="fb-word-main">FLASHBANG</div>
            <div className="fb-word-sub">DEPLOYED</div>
            <span className="fb-rule" />
          </div>
          <div className="flashbang-reveal">
            <svg
              className="flashbang-illo"
              viewBox="0 0 180 140"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Blinding light rays */}
              <g className="illo-rays" stroke="#12141E" strokeWidth="2.5" strokeLinecap="round">
                <line x1="90" y1="6" x2="90" y2="18" />
                <line x1="36" y1="22" x2="45" y2="31" />
                <line x1="144" y1="22" x2="135" y2="31" />
                <line x1="16" y1="64" x2="28" y2="64" />
                <line x1="152" y1="64" x2="164" y2="64" />
              </g>

              {/* Soft shadow under character */}
              <ellipse cx="90" cy="128" rx="42" ry="6" fill="#E8EAF2" />

              {/* Developer head */}
              <circle cx="90" cy="74" r="40" fill="#FFFFFF" stroke="#12141E" strokeWidth="3.5" />

              {/* Squinting blinded > < eyes */}
              <path
                d="M68 67 L79 72 L68 77"
                stroke="#12141E"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M112 67 L101 72 L112 77"
                stroke="#12141E"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Wavy "my eyes!" mouth */}
              <path
                d="M78 93 Q84 87 90 93 T102 93"
                stroke="#12141E"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />

              {/* Cool dark-mode sunglasses that slide down on hover */}
              <g className="illo-shades">
                <rect x="57" y="61" width="28" height="18" rx="5" fill="#12141E" />
                <rect x="95" y="61" width="28" height="18" rx="5" fill="#12141E" />
                <line x1="85" y1="68" x2="95" y2="68" stroke="#12141E" strokeWidth="3.5" />
                <line x1="50" y1="67" x2="57" y2="67" stroke="#12141E" strokeWidth="3" strokeLinecap="round" />
                <line x1="123" y1="67" x2="130" y2="67" stroke="#12141E" strokeWidth="3" strokeLinecap="round" />
                {/* Violet lens glint */}
                <line x1="63" y1="66" x2="69" y2="73" stroke="#7C4DFF" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="101" y1="66" x2="107" y2="73" stroke="#7C4DFF" strokeWidth="2.5" strokeLinecap="round" />
              </g>

              {/* Little shielding hand */}
              <path
                d="M42 98 C40 85 52 80 58 88 L64 96 C66 99 63 105 58 105 L46 105 C43 105 42 102 42 98 Z"
                fill="#FFFFFF"
                stroke="#12141E"
                strokeWidth="3"
              />
            </svg>

            <button type="button" className="flashbang-escape-btn" onClick={handleToggleTheme}>
              <Moon size={16} />
              <span>Back to Dark Mode</span>
            </button>
          </div>
        </div>
      </div>
    ) : null

  if (screen === 'playing' && session) {
    return (
      <>
        <GameArena
          key={session.sessionId}
          session={session}
          isMixed={selectedLang === 'all'}
          muted={muted}
          theme={theme}
          onToggleMute={handleToggleMute}
          onToggleTheme={handleToggleTheme}
          onExit={() => {
            setSession(null)
            navigate('lobby', 'all')
          }}
          onFinish={(finalSummary) => {
            setSummary(finalSummary)
            setSession(null)
            navigate('scorecard', selectedLang)
          }}
        />
        {flashbangOverlay}
      </>
    )
  }

  if (screen === 'scorecard' && summary) {
    return (
      <>
        <Scorecard
          summary={summary}
          onPlayAgain={() => void startQuiz(selectedLang)}
          onBackToLobby={() => {
            void loadMeta()
            navigate('lobby', 'all')
          }}
        />
        {flashbangOverlay}
      </>
    )
  }

  return (
    <>
      <Lobby
        meta={meta}
        muted={muted}
        theme={theme}
        onToggleMute={handleToggleMute}
        onToggleTheme={handleToggleTheme}
        onStartQuiz={(langId) => void startQuiz(langId)}
      />
      {flashbangOverlay}
    </>
  )
}

function parseRoute(hash: string): ParsedRoute {
  const clean = hash.replace(/^#/, '').replace(/\/+$/, '') || '/'
  const playMatch = clean.match(/^\/play\/([a-z0-9_-]+)$/i)
  if (playMatch) {
    const seg = playMatch[1].toLowerCase()
    return { screen: 'playing', lang: seg === 'mix' ? 'all' : seg }
  }
  const resultsMatch = clean.match(/^\/results\/([a-z0-9_-]+)$/i)
  if (resultsMatch) {
    const seg = resultsMatch[1].toLowerCase()
    return { screen: 'scorecard', lang: seg === 'mix' ? 'all' : seg }
  }
  return { screen: 'lobby', lang: 'all' }
}

function buildHash(screen: Screen, lang: string | 'all'): string {
  const seg = lang === 'all' ? 'mix' : lang
  if (screen === 'playing') return `#/play/${seg}`
  if (screen === 'scorecard') return `#/results/${seg}`
  return ''
}
