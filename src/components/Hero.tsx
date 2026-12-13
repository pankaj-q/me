import { motion } from 'framer-motion'
import { ArrowDownRight, Check, Copy, FileText } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { PROFILE } from '../data/portfolio'
import { useSound } from '../lib/soundContext'
import { Highlight } from './Highlight'
import { GitHubIcon, LinkedInIcon } from './Icons'

export function Hero({ onOpenResume }: { onOpenResume: () => void }) {
  const { play } = useSound()
  const [copied, setCopied] = useState(false)
  const copyTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      play('copy')
      setCopied(true)
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800)
    } catch {
      play('click')
    }
  }

  return (
    <section id="top" className="mx-auto max-w-5xl px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-24">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mb-7 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs text-[var(--ink-secondary)]"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--status-live)]" />
        <span className="font-mono-tech">{PROFILE.role}</span>
        <span className="text-[var(--ink-muted)]">·</span>
        <span>{PROFILE.batch}</span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="font-serif-display max-w-4xl text-[2.75rem] leading-[1.06] tracking-tight text-[var(--ink)] sm:text-[4.25rem] md:text-[5rem]"
      >
        Engineering <Highlight delay={0.35}>scalable backends</Highlight>, real-time systems &amp;{' '}
        <Highlight delay={0.55}>applied AI</Highlight>.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="mt-7 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg"
      >
        I’m <span className="font-medium text-[var(--ink)]">{PROFILE.name}</span>. {PROFILE.bio}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="mt-9 flex flex-wrap items-center gap-3"
      >
        <a
          href="#projects"
          onClick={() => play('click')}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--cta-bg)] px-5 py-2.5 text-sm font-medium text-[var(--cta-ink)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
        >
          <span>Selected work</span>
          <ArrowDownRight className="h-4 w-4" />
        </a>

        <button
          type="button"
          onClick={() => {
            play('open')
            onOpenResume()
          }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--card-bg)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface)]"
        >
          <FileText className="h-4 w-4 text-[var(--ink-muted)]" />
          <span>Resume</span>
        </button>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--card-bg)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface)]"
        >
          {copied ? <Check className="h-4 w-4 text-[var(--status-live)]" /> : <Copy className="h-4 w-4 text-[var(--ink-muted)]" />}
          <span className="font-mono-tech text-xs sm:text-sm">
            {copied ? 'Copied email' : PROFILE.email}
          </span>
        </button>

        <div className="flex items-center gap-2 pl-1">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => play('click')}
            aria-label="GitHub profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card-bg)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => play('click')}
            aria-label="LinkedIn profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card-bg)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
        </div>
      </motion.div>
    </section>
  )
}
