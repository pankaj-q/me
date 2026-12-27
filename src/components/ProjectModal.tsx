import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { Project } from '../data/portfolio'
import { useSound } from '../lib/soundContext'
import { GitHubIcon } from './Icons'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

function ModalPreview({ project }: { project: Project }) {
  const [videoFailed, setVideoFailed] = useState(false)

  if (videoFailed || !project.videoUrl) {
    return (
      <img
        src={project.posterUrl}
        alt={project.name}
        className="h-full w-full object-cover object-top"
      />
    )
  }

  return (
    <video
      src={project.videoUrl}
      poster={project.posterUrl}
      autoPlay
      loop
      muted
      playsInline
      onError={() => setVideoFailed(true)}
      className="h-full w-full object-cover object-top"
    />
  )
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { play } = useSound()

  useEffect(() => {
    if (!project) return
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
  }, [project, onClose, play])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => {
            play('close')
            onClose()
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            key={project.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--card-bg)] shadow-2xl"
          >
            {/* Preview Media */}
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--surface)]">
              <ModalPreview key={project.id} project={project} />

              <button
                type="button"
                onClick={() => {
                  play('close')
                  onClose()
                }}
                aria-label="Close project details"
                className="absolute right-3.5 top-3.5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--badge-bg)] text-[var(--ink)] shadow-sm transition-transform hover:scale-105"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8">
              <div>
                <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                  {project.index} · {project.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="font-serif-display mt-1 text-3xl text-[var(--ink)] sm:text-4xl"
                >
                  {project.name} — <span className="italic">{project.tagline}</span>
                </h3>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                {project.summary}
              </p>

              {/* Key Metrics Strip */}
              <div className="mt-5 flex flex-wrap gap-2">
                {project.metrics.map((metric) => (
                  <span
                    key={metric}
                    className="font-mono-tech rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs text-[var(--ink)]"
                  >
                    {metric}
                  </span>
                ))}
              </div>

              {/* System Architecture */}
              <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  System Architecture
                </p>
                <p className="font-mono-tech mt-1.5 text-xs leading-relaxed text-[var(--ink)]">
                  {project.architecture}
                </p>
              </div>

              {/* Engineering Highlights */}
              <div className="mt-6">
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Engineering Highlights
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-[var(--ink-secondary)]">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--ink)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack */}
              <div className="mt-6 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs text-[var(--ink-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => play('click')}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--cta-bg)] px-5 py-2.5 text-sm font-medium text-[var(--cta-ink)] transition-opacity hover:opacity-85"
                >
                  <span>Visit Live App</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => play('click')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--card-bg)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>Source Code</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
