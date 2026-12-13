import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import type { Project } from '../data/portfolio'
import { useSound } from '../lib/soundContext'
import { GitHubIcon } from './Icons'

interface ProjectCardProps {
  project: Project
  index: number
  onSelect: (project: Project) => void
}

export function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  const { play } = useSound()
  const [videoFailed, setVideoFailed] = useState(false)

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.16), ease: [0.22, 1, 0.36, 1] }}
      onClick={() => {
        play('open')
        onSelect(project)
      }}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] transition-colors hover:border-[var(--border-strong)]"
    >
      {/* 2.2s Looping Video Preview */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--surface)]">
        {!videoFailed ? (
          <video
            src={project.videoUrl}
            poster={project.posterUrl}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            onError={() => setVideoFailed(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
          />
        ) : (
          <img
            src={project.posterUrl}
            alt={`${project.name} preview`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
          />
        )}

        <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2">
          <span className="font-mono-tech rounded-full border border-[var(--border)] bg-[var(--badge-bg)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ink)] backdrop-blur-sm">
            {project.index}
          </span>
          <span className="font-mono-tech rounded-full border border-[var(--border)] bg-[var(--badge-bg)] px-2.5 py-0.5 text-[11px] text-[var(--ink-secondary)] backdrop-blur-sm">
            {project.category}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-serif-display text-2xl tracking-tight text-[var(--ink)] sm:text-[1.75rem]">
              {project.name}
            </h3>
            <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
              {project.metrics[0]}
            </span>
          </div>

          <p className="mt-0.5 text-xs font-medium text-[var(--ink-muted)]">
            {project.tagline}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {project.summary}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="font-mono-tech rounded-md bg-[var(--surface)] px-2 py-0.5 text-[11px] text-[var(--ink-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => play('click')}
              aria-label={`${project.name} GitHub repository`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => play('click')}
              aria-label={`${project.name} live site`}
              className="inline-flex items-center gap-1 rounded-full bg-[var(--cta-bg)] px-3 py-1.5 text-xs font-medium text-[var(--cta-ink)] transition-opacity hover:opacity-85"
            >
              <span>Live</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
