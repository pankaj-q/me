import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Download, X } from 'lucide-react'
import { useEffect } from 'react'
import { PROFILE } from '../data/portfolio'
import { useSound } from '../lib/soundContext'

interface ResumeModalProps {
  open: boolean
  onClose: () => void
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const { play } = useSound()

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        play('close')
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose, play])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => {
            play("close");
            onClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-3 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--card-bg)] shadow-2xl"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-3.5 sm:px-6">
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Resume Preview
                </p>
                <h3
                  id="resume-modal-title"
                  className="font-serif-display text-xl text-[var(--ink)] sm:text-2xl"
                >
                  {PROFILE.name} —{" "}
                  <span className="italic">Curriculum Vitae</span>
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => play("click")}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)]"
                >
                  <span>Open</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href={PROFILE.resumeUrl}
                  download="Pankaj_Kumar_Resume.pdf"
                  onClick={() => play("copy")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--cta-bg)] px-4 py-1.5 text-xs font-medium text-[var(--cta-ink)] transition-opacity hover:opacity-85"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    play("close");
                    onClose();
                  }}
                  aria-label="Close resume preview"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Crisp Cross-Browser Resume Preview */}
            <div className="flex-1 overflow-y-auto bg-[var(--surface)] p-4 sm:p-8">
              <div className="mx-auto max-w-2xl overflow-hidden rounded-xl border border-[var(--border)] bg-white shadow-sm">
                <img
                  src="/media/resume-preview.png?v=99"
                  alt="Pankaj Kumar Resume Preview"
                  className="block h-auto w-full select-none"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
