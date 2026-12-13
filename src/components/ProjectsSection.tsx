import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { PROJECTS, type Project, type ProjectCategory } from '../data/portfolio'
import { useSound } from '../lib/soundContext'
import { Highlight } from './Highlight'
import { ProjectCard } from './ProjectCard'
import { ProjectModal } from './ProjectModal'

type FilterOption = 'All' | ProjectCategory

const FILTERS: FilterOption[] = ['All', 'Backend & Systems', 'AI & Agents', 'Full-Stack & Native']

export function ProjectsSection() {
  const { play } = useSound()
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS
    return PROJECTS.filter((p) => p.category === activeFilter)
  }, [activeFilter])

  return (
    <section id="projects" className="mx-auto max-w-5xl scroll-mt-20 px-5 py-16 sm:px-8 sm:py-20">
      <div className="flex flex-col justify-between gap-5 border-b border-[var(--border)] pb-8 lg:flex-row lg:items-end">
        <div className="min-w-0">
          <p className="font-mono-tech text-xs uppercase tracking-widest text-[var(--ink-muted)]">
            02 / Selected &amp; Live Builds
          </p>
          <h2 className="font-serif-display mt-1 text-3xl text-[var(--ink)] sm:text-4xl">
            Production apps &amp; <Highlight delay={0.15}>shipped systems</Highlight>.
          </h2>
        </div>

        {/* Category Filter Tabs */}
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

      {/* Project Grid */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {visibleProjects.map((project, idx) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={idx}
            onSelect={setSelectedProject}
          />
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
