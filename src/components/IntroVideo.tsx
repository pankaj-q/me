import { motion } from 'framer-motion'
import { Pause, Play, Upload, Volume2, VolumeX } from 'lucide-react'
import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import { PROFILE } from '../data/portfolio'
import { useSound } from '../lib/soundContext'
import { Highlight } from './Highlight'

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

const isDev = import.meta.env.DEV

/**
 * Edited-style studio player frame reserved for Pankaj's 1-minute intro video.
 * Plays `PROFILE.introVideoUrl` (CloudFront/S3 or `/intro.mp4`) for all visitors;
 * local preview picking is enabled only during local development (`import.meta.env.DEV`).
 */
export function IntroVideo() {
  const { play } = useSound()
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const objectUrlRef = useRef<string | null>(null)

  const [videoSrc, setVideoSrc] = useState<string>(PROFILE.introVideoUrl)
  const [hasError, setHasError] = useState<boolean>(false)
  const [isPlaying, setIsPlaying] = useState<boolean>(false)
  const [isMuted, setIsMuted] = useState<boolean>(false)
  const [currentTime, setCurrentTime] = useState<number>(0)
  const [duration, setDuration] = useState<number>(60)

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current)
      }
    }
  }, [])

  const togglePlay = () => {
    const el = videoRef.current
    if (!el || hasError) {
      play('click')
      return
    }
    if (el.paused) {
      void el.play()
      setIsPlaying(true)
      play('open')
    } else {
      el.pause()
      setIsPlaying(false)
      play('close')
    }
  }

  const toggleMute = () => {
    const el = videoRef.current
    play('switch')
    if (!el) return
    el.muted = !el.muted
    setIsMuted(el.muted)
  }

  const handleFilePick = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !file.type.startsWith('video/')) return
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current)
    }
    play('open')
    const url = URL.createObjectURL(file)
    objectUrlRef.current = url
    setVideoSrc(url)
    setHasError(false)
    setIsPlaying(false)
    setCurrentTime(0)
  }

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0
  const resolvedSrc =
    !videoSrc.startsWith('blob:') && !videoSrc.includes('#')
      ? `${videoSrc}#t=0.001`
      : videoSrc

  return (
    <section id="intro" className="mx-auto max-w-5xl scroll-mt-20 px-5 py-12 sm:px-8 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[var(--ink-muted)]">
              01 / Introduction
            </p>
            <h2 className="font-serif-display mt-1 text-3xl text-[var(--ink)] sm:text-4xl">
              Meet the engineer behind the <Highlight delay={0.2}>systems</Highlight>.
            </h2>
          </div>

          {isDev && (
            <>
              <button
                type="button"
                onClick={() => {
                  play('click')
                  fileInputRef.current?.click()
                }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--card-bg)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--ink)]"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>{!hasError ? 'Swap intro clip' : 'Preview local video'}</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                onChange={handleFilePick}
                className="hidden"
              />
            </>
          )}
        </div>

        {/* Edited Studio Frame */}
        <div className="relative overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#111111] shadow-[0_20px_60px_-24px_rgba(17,17,17,0.22)]">
          <div className="relative aspect-video w-full overflow-hidden">
            {!hasError ? (
              <video
                ref={videoRef}
                src={resolvedSrc}
                playsInline
                preload="metadata"
                onClick={togglePlay}
                onError={() => setHasError(true)}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 60)}
                onEnded={() => setIsPlaying(false)}
                className="h-full w-full cursor-pointer object-cover contrast-[1.03] saturate-[0.96]"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center text-white">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/55">
                  Studio Video Slot · 01:00
                </p>
                {isDev ? (
                  <>
                    <p className="font-serif-display mt-3 max-w-md text-2xl italic text-white/90 sm:text-3xl">
                      Drop your 1-minute intro at <span className="underline decoration-amber-300/70 underline-offset-4">public/intro.mp4</span>
                    </p>
                    <p className="mt-2 max-w-md text-xs text-white/60 sm:text-sm">
                      Only visible locally in dev mode. Visitors only see the player once deployed.
                    </p>
                  </>
                ) : (
                  <p className="font-serif-display mt-3 max-w-md text-2xl italic text-white/90 sm:text-3xl">
                    60-second introduction video coming soon.
                  </p>
                )}
              </div>
            )}

            {/* Editorial Vignette + Film Grain Overlay (non-blocking) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_58%,rgba(0,0,0,0.52)_100%)]"
            />
            <div aria-hidden="true" className="studio-grain pointer-events-none absolute inset-0 opacity-30" />

            {/* Top Studio Metadata Bar */}
            <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4 sm:p-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3 py-1 backdrop-blur-md">
                <span className={`h-1.5 w-1.5 rounded-full ${isPlaying ? 'animate-pulse bg-red-400' : 'bg-white/60'}`} />
                <span className="font-mono-tech text-[11px] tracking-wider text-white/85">
                  INTRO · {formatTime(duration)}
                </span>
              </div>

              <div className="font-mono-tech rounded-full border border-white/15 bg-black/45 px-3 py-1 text-[11px] text-white/85 backdrop-blur-md">
                {formatTime(currentTime)} / {formatTime(duration)}
              </div>
            </div>

            {/* Center Play Button */}
            {!hasError && !isPlaying && (
              <motion.button
                type="button"
                onClick={togglePlay}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                aria-label="Play introduction video"
                className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/95 text-[var(--ink)] shadow-lg backdrop-blur-md"
              >
                <Play className="ml-0.5 h-6 w-6 fill-current" />
              </motion.button>
            )}

            {/* Bottom Edited Lower-Third + Minimal Controls */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4 pt-10 sm:p-6">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="font-serif-display text-xl italic text-white sm:text-2xl">
                    Pankaj Kumar
                  </p>
                  <p className="font-mono-tech text-[11px] text-white/70">
                    Node.js · Redis · AWS · Multi-Agent AI
                  </p>
                </div>

                {!hasError && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? 'Pause video' : 'Play video'}
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20"
                    >
                      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20"
                    >
                      {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </button>
                  </div>
                )}
              </div>

              {/* Clean Scrubber Line */}
              <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full bg-amber-300 transition-[width] duration-150"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
