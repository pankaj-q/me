import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { PROJECTS, type Project, type ProjectCategory } from '../data/portfolio'
import { useSound } from '../lib/soundContext'
import { Highlight } from './Highlight'
import { GitHubIcon } from './Icons'
import { ProjectModal } from './ProjectModal'

type FilterOption = 'All' | ProjectCategory

const FILTERS: FilterOption[] = ['All', 'Backend & Systems', 'AI & Agents', 'Full-Stack & Native']

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 72 : -72,
    opacity: 0,
    scale: 0.97,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -72 : 72,
    opacity: 0,
    scale: 0.97,
  }),
}

const AUTO_SLIDE_MS = 3500

export function ProjectsSection() {
  const { play } = useSound()
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All')
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [autoPlay, setAutoPlay] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS
    return PROJECTS.filter((p) => p.category === activeFilter)
  }, [activeFilter])

  const safeIndex = Math.min(activeIndex, Math.max(0, visibleProjects.length - 1))
  const currentProject = visibleProjects[safeIndex]

  const goTo = (nextIdx: number, dir: number, withSound = true) => {
    if (visibleProjects.length <= 1) return
    const wrapped = (nextIdx + visibleProjects.length) % visibleProjects.length
    setDirection(dir)
    setActiveIndex(wrapped)
    if (withSound) play('switch')
  }

  useEffect(() => {
    if (!autoPlay || isPaused || selectedProject || visibleProjects.length <= 1) return
    const timer = window.setInterval(() => {
      setDirection(1)
      setActiveIndex((prev) => (prev + 1) % visibleProjects.length)
    }, AUTO_SLIDE_MS)
    return () => window.clearInterval(timer)
  }, [autoPlay, isPaused, selectedProject, visibleProjects.length, safeIndex])

  return (
    <section id="projects" className="mx-auto max-w-5xl scroll-mt-20 px-5 py-16 sm:px-8 sm:py-20">
      {/* Header + Filter Bar */}
      <div className="flex flex-col justify-between gap-5 border-b border-[var(--border)] pb-8 lg:flex-row lg:items-end">
        <div className="min-w-0">
          <p className="font-mono-tech text-xs uppercase tracking-widest text-[var(--ink-muted)]">
            02 / Selected &amp; Live Builds
          </p>
          <h2 className="font-serif-display mt-1 text-3xl text-[var(--ink)] sm:text-4xl">
            Production apps &amp; <Highlight delay={0.15}>shipped systems</Highlight>.
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex max-w-full shrink-0 flex-nowrap items-center gap-1 overflow-x-auto rounded-full border border-[var(--border)] bg-[var(--surface)] p-1"
        >
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  play('switch')
                  setActiveFilter(filter)
                  setDirection(1)
                  setActiveIndex(0)
                }}
                className={`relative shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive ? 'text-[var(--ink)]' : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full border border-[var(--border)] bg-[var(--pill-active)] shadow-xs"
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* One-by-One Sliding Spotlight Stage */}
      {currentProject && (
        <div className="mt-10">
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card-bg)]"
          >
            {autoPlay && !isPaused && !selectedProject && (
              <motion.div
                key={`progress-${currentProject.id}-${safeIndex}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: AUTO_SLIDE_MS / 1000, ease: 'linear' }}
                style={{ originX: 0 }}
                className="absolute inset-x-0 top-0 z-20 h-[2px] bg-[var(--ink)]"
              />
            )}
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.article
                key={currentProject.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.16}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -55) goTo(safeIndex + 1, 1)
                  else if (info.offset.x > 55) goTo(safeIndex - 1, -1)
                }}
                className="grid cursor-grab active:cursor-grabbing md:grid-cols-[1.3fr_1fr]"
              >
                {/* Left: Active 2.2s Video Preview */}
                <div
                  onClick={() => {
                    play('open')
                    setSelectedProject(currentProject)
                  }}
                  className="group relative aspect-[16/10] cursor-pointer overflow-hidden border-b border-[var(--border)] bg-[var(--surface)] md:aspect-auto md:min-h-[380px] md:border-b-0 md:border-r"
                >
                  {currentProject.videoUrl ? (
                    <video
                      src={currentProject.videoUrl}
                      poster={currentProject.posterUrl}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <img
                      src={currentProject.posterUrl}
                      alt={currentProject.name}
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  )}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/45 to-transparent"
                  />

                  {/* Top Badges */}
                  <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2">
                    <span className="font-mono-tech rounded-full border border-[var(--border)] bg-[var(--badge-bg)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ink)] backdrop-blur-sm">
                      {String(safeIndex + 1).padStart(2, '0')} / {String(visibleProjects.length).padStart(2, '0')}
                    </span>
                    <span className="font-mono-tech rounded-full border border-[var(--border)] bg-[var(--badge-bg)] px-2.5 py-0.5 text-[11px] text-[var(--ink-secondary)] backdrop-blur-sm">
                      {currentProject.category}
                    </span>
                  </div>

                  {/* Bottom Live Indicator */}
                  <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white">
                    <span className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3 py-1 text-[11px] backdrop-blur-md">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                      {currentProject.liveUrl.replace(/^https?:\/\//, '')}
                    </span>
                    <span className="rounded-full border border-white/15 bg-black/55 px-3 py-1 text-[11px] font-medium opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                      Preview details →
                    </span>
                  </div>
                </div>

                {/* Right: Active Project Editorial Details */}
                <div className="flex flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                        Episode {currentProject.index}
                      </span>
                      <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                        {currentProject.year}
                      </span>
                    </div>

                    <h3 className="font-serif-display mt-2 text-3xl tracking-tight text-[var(--ink)] sm:text-4xl">
                      {currentProject.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[var(--ink-muted)]">
                      {currentProject.tagline}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {currentProject.summary}
                    </p>

                    {/* Key Metrics */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {currentProject.metrics.slice(0, 3).map((metric) => (
                        <span
                          key={metric}
                          className="font-mono-tech rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] text-[var(--ink)]"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>

                    {/* Top Stack */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {currentProject.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-tech rounded-md bg-[var(--surface-muted)] px-2 py-0.5 text-[11px] text-[var(--ink-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
                    <button
                      type="button"
                      onClick={() => {
                        play('open')
                        setSelectedProject(currentProject)
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[var(--ink)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--ink)]"
                    >
                      <span>Architecture &amp; highlights</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    <div className="flex items-center gap-2">
                      <a
                        href={currentProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => play('click')}
                        aria-label={`${currentProject.name} GitHub repository`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={currentProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => play('click')}
                        className="inline-flex items-center gap-1 rounded-full bg-[var(--cta-bg)] px-3.5 py-1.5 text-xs font-medium text-[var(--cta-ink)] transition-opacity hover:opacity-85"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Netflix-Style "Up Next" Episode Rail + Controls */}
          <div className="mt-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goTo(safeIndex - 1, -1)}
                aria-label="Previous project"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--card-bg)] text-[var(--ink)] transition-colors hover:bg-[var(--surface)]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => goTo(safeIndex + 1, 1)}
                aria-label="Next project"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--card-bg)] text-[var(--ink)] transition-colors hover:bg-[var(--surface)]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  play('switch')
                  setIsPaused(false)
                  setAutoPlay((prev) => !prev)
                }}
                aria-label={autoPlay ? 'Pause auto-slide' : 'Auto-slide projects'}
                aria-pressed={autoPlay}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  autoPlay
                    ? 'border-[var(--cta-bg)] bg-[var(--cta-bg)] text-[var(--cta-ink)]'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                }`}
              >
                {autoPlay ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                <span>{autoPlay ? 'Auto on' : 'Auto slide'}</span>
              </button>
            </div>

            <p className="font-mono-tech hidden text-[11px] text-[var(--ink-muted)] sm:block">
              Select an episode or swipe to switch
            </p>
          </div>

          {/* Episode Thumbnail Rail */}
          <div
            role="listbox"
            aria-label="Select a project to preview"
            className="mt-4 flex gap-3 overflow-x-auto pb-2"
          >
            {visibleProjects.map((proj, idx) => {
              const isSelected = idx === safeIndex
              return (
                <button
                  key={proj.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => goTo(idx, idx >= safeIndex ? 1 : -1)}
                  className={`group relative w-40 shrink-0 cursor-pointer overflow-hidden rounded-xl border text-left transition-all duration-300 sm:w-44 ${
                    isSelected
                      ? 'border-[var(--ink)] bg-[var(--card-bg)] opacity-100 shadow-sm'
                      : 'border-[var(--border)] bg-[var(--surface)] opacity-60 hover:border-[var(--border-strong)] hover:opacity-100'
                  }`}
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--surface-muted)]">
                    <img
                      src={proj.posterUrl}
                      alt={proj.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="font-mono-tech absolute left-2 top-2 rounded-full border border-[var(--border)] bg-[var(--badge-bg)] px-2 py-0.5 text-[10px] font-medium text-[var(--ink)]">
                      {proj.index}
                    </span>
                  </div>

                  <div className="px-3 py-2.5">
                    <p className="truncate text-xs font-semibold text-[var(--ink)]">
                      {proj.name}
                    </p>
                    <p className="truncate text-[11px] text-[var(--ink-muted)]">
                      {proj.tagline}
                    </p>
                  </div>

                  {/* Active Highlight Bar */}
                  {isSelected && (
                    <motion.div
                      layoutId="episode-active-bar"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="h-[2.5px] w-full bg-[var(--ink)]"
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
