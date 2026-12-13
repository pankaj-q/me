import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { SoundContext, type SoundCue } from './soundContext'

const STORAGE_KEY = 'pk-portfolio-sound'

/**
 * Synthesizes tiny, ultra-subtle Web Audio API micro-sounds (~15-60ms)
 * so every click has tactile feedback without loading external audio files.
 */
function synthesizeCue(ctx: AudioContext, cue: SoundCue) {
  const now = ctx.currentTime

  if (cue === 'click') {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(620, now)
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.018)

    gain.gain.setValueAtTime(0.038, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.02)
    return
  }

  if (cue === 'switch') {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(520, now)
    osc.frequency.exponentialRampToValueAtTime(780, now + 0.026)

    gain.gain.setValueAtTime(0.032, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.03)
    return
  }

  if (cue === 'copy') {
    const notes = [660, 990]
    notes.forEach((freq, idx) => {
      const start = now + idx * 0.045
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, start)

      gain.gain.setValueAtTime(0.035, start)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.065)

      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(start)
      osc.stop(start + 0.07)
    })
    return
  }

  if (cue === 'open') {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(320, now)
    osc.frequency.exponentialRampToValueAtTime(540, now + 0.032)

    gain.gain.setValueAtTime(0.035, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.04)
    return
  }

  if (cue === 'close') {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(440, now)
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.028)

    gain.gain.setValueAtTime(0.03, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.032)
  }
}

export function SoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved === null ? true : saved === 'true'
    } catch {
      return true
    }
  })

  const ctxRef = useRef<AudioContext | null>(null)

  const getContext = useCallback(() => {
    if (typeof window === 'undefined') return null
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (AudioCtx) {
        ctxRef.current = new AudioCtx()
      }
    }
    if (ctxRef.current?.state === 'suspended') {
      void ctxRef.current.resume()
    }
    return ctxRef.current
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(enabled))
    } catch {
      // ignore storage restrictions
    }
  }, [enabled])

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        void ctxRef.current.close()
        ctxRef.current = null
      }
    }
  }, [])

  const play = useCallback(
    (cue: SoundCue = 'click') => {
      if (!enabled) return
      const ctx = getContext()
      if (!ctx) return
      try {
        synthesizeCue(ctx, cue)
      } catch {
        // ignore audio errors
      }
    },
    [enabled, getContext],
  )

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev
      if (next) {
        const ctx = getContext()
        if (ctx) {
          try {
            synthesizeCue(ctx, 'switch')
          } catch {
            // ignore
          }
        }
      }
      return next
    })
  }, [getContext])

  return (
    <SoundContext.Provider value={{ enabled, toggle, play }}>
      {children}
    </SoundContext.Provider>
  )
}
