import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, FileText, Mail, Phone } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { PROFILE } from '../data/portfolio'
import { useSound } from '../lib/soundContext'
import { Highlight } from './Highlight'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer({ onOpenResume }: { onOpenResume: () => void }) {
  const { play } = useSound()
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null)
  const copyTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  const copyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email)
      play('copy')
      setCopiedEmail(email)
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
      copyTimerRef.current = window.setTimeout(() => setCopiedEmail(null), 1800)
    } catch {
      play('click')
    }
  }

  return (
    <footer id="contact" className="mx-auto max-w-5xl scroll-mt-20 border-t border-[var(--border)] px-5 py-16 sm:px-8 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col justify-between gap-8 md:flex-row md:items-end"
      >
        <div>
          <p className="font-mono-tech text-xs uppercase tracking-widest text-[var(--ink-muted)]">
            05 / Contact
          </p>
          <h2 className="font-serif-display mt-1 text-4xl text-[var(--ink)] sm:text-5xl">
            Let’s build something <Highlight delay={0.15}>reliable</Highlight>.
          </h2>
          <p className="mt-3 max-w-md text-sm text-[var(--ink-secondary)]">
            Available for Software Engineer / Backend Developer roles and technical collaborations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 md:max-w-lg md:justify-end">
          <button
            type="button"
            onClick={() => copyEmail(PROFILE.email)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--cta-bg)] px-5 py-2.5 text-sm font-medium text-[var(--cta-ink)] transition-opacity hover:opacity-85"
          >
            {copiedEmail === PROFILE.email ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span>{copiedEmail === PROFILE.email ? 'Email copied' : PROFILE.email}</span>
          </button>

          <button
            type="button"
            onClick={() => copyEmail(PROFILE.secondaryEmail)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--card-bg)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface)]"
          >
            {copiedEmail === PROFILE.secondaryEmail ? (
              <Check className="h-4 w-4 text-[var(--status-live)]" />
            ) : (
              <Copy className="h-4 w-4 text-[var(--ink-muted)]" />
            )}
            <span className="font-mono-tech text-xs">
              {copiedEmail === PROFILE.secondaryEmail ? 'Email copied' : PROFILE.secondaryEmail}
            </span>
          </button>

          <a
            href={`mailto:${PROFILE.email}`}
            onClick={() => play('click')}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--card-bg)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface)]"
          >
            <Mail className="h-4 w-4 text-[var(--ink-muted)]" />
            <span>Email</span>
          </a>

          <a
            href={`tel:${PROFILE.phone}`}
            onClick={() => play('click')}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--card-bg)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface)]"
          >
            <Phone className="h-4 w-4 text-[var(--ink-muted)]" />
            <span className="font-mono-tech text-xs">{PROFILE.phone}</span>
          </a>
        </div>
      </motion.div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6 text-xs text-[var(--ink-muted)]">
        <p className="font-mono-tech">
          © {CURRENT_YEAR} {PROFILE.name}
        </p>

        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={() => {
              play('open')
              onOpenResume()
            }}
            className="inline-flex cursor-pointer items-center gap-1 transition-colors hover:text-[var(--ink)]"
          >
            <span>Resume</span>
            <FileText className="h-3.5 w-3.5" />
          </button>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => play('click')}
            className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink)]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => play('click')}
            className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink)]"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
