import { useRef, useState } from 'react'
import { Volume2, VolumeX, Shuffle, Sun, Moon, GitCommitHorizontal, Bot } from 'lucide-react'
// import { ArrowUpRight } from 'lucide-react' // Re-enable when language grid returns
import type { LobbyMeta } from '../types'
// import type { LanguageSummary } from '../types' // Re-enable when language grid returns
import { soundEngine } from '../audio/soundEngine'
import { BrandLogo } from './BrandLogo'

interface LobbyProps {
  meta: LobbyMeta
  muted: boolean
  theme: 'light' | 'dark'
  onToggleMute: () => void
  onToggleTheme: () => void
  onStartQuiz: (languageId: string | 'all') => void
}

export function Lobby({
  meta,
  muted,
  theme,
  onToggleMute,
  onToggleTheme,
  onStartQuiz,
}: LobbyProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const stageRef = useRef<HTMLDivElement | null>(null)

  const handleSelect = (langId: string | 'all') => {
    soundEngine.playRoundStart()
    onStartQuiz(langId)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect) return
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    setTilt({ x: nx, y: ny })
  }

  return (
    <div className="lobby-shell">
      <header className="topbar">
        <BrandLogo />

        <div className="topbar-controls">
          <button
            type="button"
            className="pill-nav-link sfx-pill"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
          <button
            type="button"
            className="pill-nav-link sfx-pill"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
          >
            {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
            <span>{muted ? 'Muted' : 'SFX on'}</span>
          </button>
        </div>
      </header>

      <main className="lobby-main">
        <section className="hero-centered">
          <h1>
            Spot the AI code
            <br />
            in a side-by-side diff
          </h1>
          <p className="hero-sub">
            Pre-2022 open-source commits vs. AI models writing the same function.
          </p>

          <div className="hero-cta-row">
            <button
              type="button"
              className="btn-violet"
              disabled={meta.totalReadyPairs === 0}
              onClick={() => handleSelect('all')}
            >
              <Shuffle size={17} />
              <span>Play 10 rounds</span>
            </button>
          </div>

          <div
            ref={stageRef}
            className="riso-stage"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          >
            <div
              className="riso-layer riso-yellow"
              style={{
                transform: `rotate(-2.2deg) translate3d(${tilt.x * -10}px, ${tilt.y * -6}px, 0)`,
              }}
            />
            <div
              className="riso-layer riso-pink"
              style={{
                transform: `rotate(-1.1deg) translate3d(${tilt.x * -5}px, ${tilt.y * -3}px, 0)`,
              }}
            />
            <div className="riso-card">
              <div className="riso-noise" aria-hidden="true" />

              <svg className="riso-orbits" viewBox="0 0 900 320" fill="none" aria-hidden="true">
                <circle cx="190" cy="170" r="120" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
                <circle cx="190" cy="170" r="78" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
                <path
                  d="M 40 270 Q 320 40 610 210 T 880 90"
                  stroke="rgba(255,255,255,0.3)"
                  strokeWidth="1.5"
                />
              </svg>

              <div
                className="riso-diff-preview"
                style={{
                  transform: `translate3d(${tilt.x * 7}px, ${tilt.y * 5}px, 0)`,
                }}
              >
                <div className="mini-pane mini-pane-human">
                  <div className="mini-pane-top">
                    <div className="mini-pane-dots">
                      <span className="dot red" />
                      <span className="dot yellow" />
                      <span className="dot green" />
                    </div>
                    <span className="mini-pane-meta">
                      <GitCommitHorizontal size={12} />
                      <span>commit · 2017</span>
                    </span>
                  </div>
                  <pre className="mini-code-block" aria-label="Human code example">
                    <code>
                      <span className="mc-line"><span className="tok-kw">def</span> <span className="tok-fn">retry</span>(fn):</span>
                      <span className="mc-line mc-diff-human">  <span className="tok-cm"># idk why 3 works, 2 broke prod</span></span>
                      <span className="mc-line">  <span className="tok-kw">for</span> _ <span className="tok-kw">in</span> <span className="tok-fn">range</span>(3):</span>
                      <span className="mc-line">    <span className="tok-kw">try</span>: <span className="tok-kw">return</span> <span className="tok-fn">fn</span>()</span>
                      <span className="mc-line mc-diff-human">    <span className="tok-kw">except</span>: <span className="tok-kw">pass</span>  <span className="tok-cm"># pray</span></span>
                    </code>
                  </pre>
                  <div className="pane-stamp stamp-human-pill">HUMAN CODE</div>
                </div>

                <div className="vs-badge" aria-hidden="true">VS</div>

                <div className="mini-pane mini-pane-ai">
                  <div className="mini-pane-top">
                    <div className="mini-pane-dots">
                      <span className="dot red" />
                      <span className="dot yellow" />
                      <span className="dot green" />
                    </div>
                    <span className="mini-pane-meta meta-ai">
                      <Bot size={12} />
                      <span>synthetic · AI</span>
                    </span>
                  </div>
                  <pre className="mini-code-block" aria-label="Meat Proxy AI code example">
                    <code>
                      <span className="mc-line"><span className="tok-kw">def</span> <span className="tok-fn">retry</span>(fn: <span className="tok-ty">Callable</span>, tries: <span className="tok-ty">int</span> = 3):</span>
                      <span className="mc-line mc-diff-ai">  <span className="tok-str">&quot;&quot;&quot;Resilient retry with backoff.&quot;&quot;&quot;</span></span>
                      <span className="mc-line">  <span className="tok-kw">for</span> attempt <span className="tok-kw">in</span> <span className="tok-fn">range</span>(tries):</span>
                      <span className="mc-line mc-diff-ai">    <span className="tok-kw">if</span> res := <span className="tok-fn">_run_safely</span>(fn):</span>
                      <span className="mc-line">      <span className="tok-kw">return</span> res</span>
                    </code>
                  </pre>
                  <div className="pane-stamp stamp-proxy-pill">MEAT PROXY</div>
                </div>
              </div>

              <div className="riso-footer-stats">
                <span className="riso-stat-chip">
                  <strong>{meta.totalReadyPairs}</strong> pairs live
                </span>
                <span className="riso-stat-chip">
                  Pre-2022 OSS vs. <strong>{meta.models.join(', ') || 'AI models'}</strong>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Language picker grid (re-enable once all 1,000 pairs are generated)
        <section className="lang-section">
          <div className="lang-grid">
            {dataset.languages.map((lang: LanguageSummary) => {
              const ready = lang.readyPairs > 0

              return (
                <button
                  key={lang.id}
                  type="button"
                  className={`lang-card ${ready ? 'is-ready' : 'is-pending'}`}
                  disabled={!ready}
                  onClick={() => handleSelect(lang.id)}
                >
                  <div className="lang-card-top">
                    <span className="lang-dot" aria-hidden="true" />
                    {ready ? (
                      <ArrowUpRight size={16} className="lang-arrow" />
                    ) : (
                      <span className="lang-wait-chip">Soon</span>
                    )}
                  </div>

                  <div className="lang-name">{lang.label}</div>

                  <div className="lang-count-pill">
                    {ready ? `${lang.readyPairs} pairs ready` : `0 / ${lang.totalPrompts}`}
                  </div>
                </button>
              )
            })}
          </div>
        </section>
        */}
      </main>
    </div>
  )
}
