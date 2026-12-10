class SoundEngine {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private muted = false

  constructor() {
    if (typeof window !== 'undefined') {
      const unlock = () => {
        const ctx = this.getOrCreateContext()
        if (ctx && ctx.state === 'suspended') {
          void ctx.resume()
        }
      }
      window.addEventListener('pointerdown', unlock, { passive: true })
      window.addEventListener('keydown', unlock, { passive: true })
    }
  }

  private getOrCreateContext(): AudioContext | null {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!AudioCtx) return null
      this.ctx = new AudioCtx()
      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.value = 0.7
      this.masterGain.connect(this.ctx.destination)
    }
    return this.ctx
  }

  private withReadyContext(fn: (ctx: AudioContext, out: AudioNode) => void) {
    if (this.muted) return
    const ctx = this.getOrCreateContext()
    if (!ctx || !this.masterGain) return
    const out = this.masterGain

    if (ctx.state === 'suspended') {
      void ctx.resume().then(() => {
        if (!this.muted) fn(ctx, out)
      })
    } else {
      fn(ctx, out)
    }
  }

  public setMuted(muted: boolean) {
    this.muted = muted
  }

  public isMuted(): boolean {
    return this.muted
  }

  public playClick() {
    this.withReadyContext((ctx, out) => {
      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(640, now)
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.055)
      gain.gain.setValueAtTime(0.32, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06)
      osc.connect(gain)
      gain.connect(out)
      osc.start(now)
      osc.stop(now + 0.065)
    })
  }

  public playRoundStart() {
    this.withReadyContext((ctx, out) => {
      const now = ctx.currentTime
      const notes = [440, 587.33, 659.25]
      notes.forEach((freq, i) => {
        const t = now + i * 0.055
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'triangle'
        osc.frequency.setValueAtTime(freq, t)
        gain.gain.setValueAtTime(0.26, t)
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14)
        osc.connect(gain)
        gain.connect(out)
        osc.start(t)
        osc.stop(t + 0.15)
      })
    })
  }

  private playStampThud(ctx: AudioContext, out: AudioNode, start: number) {
    // Low punchy rubber-stamp thump
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(170, start)
    osc.frequency.exponentialRampToValueAtTime(45, start + 0.12)
    gain.gain.setValueAtTime(0.65, start)
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.14)
    osc.connect(gain)
    gain.connect(out)
    osc.start(start)
    osc.stop(start + 0.15)

    // Crisp paper-slap noise burst
    const bufferSize = Math.floor(ctx.sampleRate * 0.05)
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = noiseBuffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35))
    }
    const noise = ctx.createBufferSource()
    noise.buffer = noiseBuffer
    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 1100
    const nGain = ctx.createGain()
    nGain.gain.setValueAtTime(0.35, start)
    nGain.gain.exponentialRampToValueAtTime(0.001, start + 0.055)
    noise.connect(filter)
    filter.connect(nGain)
    nGain.connect(out)
    noise.start(start)
  }

  public playStampCorrect(streak: number) {
    this.withReadyContext((ctx, out) => {
      const now = ctx.currentTime
      this.playStampThud(ctx, out, now)

      // Pitch climbs with combo streak
      const semitoneBoost = Math.min(Math.max(streak - 1, 0), 7)
      const mult = Math.pow(2, semitoneBoost / 12)
      const notes = [523.25 * mult, 659.25 * mult, 783.99 * mult, 1046.5 * mult]

      notes.forEach((freq, idx) => {
        const t = now + 0.05 + idx * 0.06
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'triangle'
        osc.frequency.setValueAtTime(freq, t)
        gain.gain.setValueAtTime(0.32, t)
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24)
        osc.connect(gain)
        gain.connect(out)
        osc.start(t)
        osc.stop(t + 0.26)
      })
    })
  }

  public playStampWrong() {
    this.withReadyContext((ctx, out) => {
      const now = ctx.currentTime
      this.playStampThud(ctx, out, now)

      const notes = [260, 185]
      notes.forEach((freq, idx) => {
        const t = now + 0.05 + idx * 0.13
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sawtooth'
        osc.frequency.setValueAtTime(freq, t)
        osc.frequency.linearRampToValueAtTime(freq * 0.84, t + 0.15)

        const lp = ctx.createBiquadFilter()
        lp.type = 'lowpass'
        lp.frequency.value = 1200

        gain.gain.setValueAtTime(0.26, t)
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.19)
        osc.connect(lp)
        lp.connect(gain)
        gain.connect(out)
        osc.start(t)
        osc.stop(t + 0.2)
      })
    })
  }

  public playFanfare(score: number, total: number) {
    this.withReadyContext((ctx, out) => {
      const now = ctx.currentTime
      const ratio = total > 0 ? score / total : 0

      const seq =
        ratio >= 0.7
          ? [523.25, 659.25, 783.99, 1046.5, 1318.5]
          : ratio >= 0.4
            ? [440, 523.25, 659.25, 783.99]
            : [311.13, 293.66, 261.63, 220]

      seq.forEach((freq, idx) => {
        const t = now + idx * 0.095
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = ratio >= 0.4 ? 'triangle' : 'sawtooth'
        osc.frequency.setValueAtTime(freq, t)
        gain.gain.setValueAtTime(0.32, t)
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.36)
        osc.connect(gain)
        gain.connect(out)
        osc.start(t)
        osc.stop(t + 0.38)
      })
    })
  }

  public playFlashbang() {
    this.withReadyContext((ctx, out) => {
      const now = ctx.currentTime

      // Crisp noise bang burst
      const len = Math.floor(ctx.sampleRate * 0.25)
      const buf = ctx.createBuffer(1, len, ctx.sampleRate)
      const data = buf.getChannelData(0)
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.05))
      }
      const noise = ctx.createBufferSource()
      noise.buffer = buf
      const nGain = ctx.createGain()
      nGain.gain.setValueAtTime(0.55, now)
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24)
      noise.connect(nGain)
      nGain.connect(out)
      noise.start(now)

      // Comedic soft high-pitched tinnitus ring that fades smoothly
      const ring = ctx.createOscillator()
      const rGain = ctx.createGain()
      ring.type = 'sine'
      ring.frequency.setValueAtTime(3400, now + 0.03)
      rGain.gain.setValueAtTime(0.001, now)
      rGain.gain.linearRampToValueAtTime(0.11, now + 0.06)
      rGain.gain.exponentialRampToValueAtTime(0.0008, now + 1.5)
      ring.connect(rGain)
      rGain.connect(out)
      ring.start(now)
      ring.stop(now + 1.55)
    })
  }

  public playRelief() {
    this.withReadyContext((ctx, out) => {
      const now = ctx.currentTime
      const notes = [392, 329.63, 261.63]
      notes.forEach((freq, i) => {
        const t = now + i * 0.07
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(freq, t)
        gain.gain.setValueAtTime(0.24, t)
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28)
        osc.connect(gain)
        gain.connect(out)
        osc.start(t)
        osc.stop(t + 0.3)
      })
    })
  }
}

export const soundEngine = new SoundEngine()
