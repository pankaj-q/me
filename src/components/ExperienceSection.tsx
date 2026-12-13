import { motion } from 'framer-motion'
import { FileText } from 'lucide-react'
import { CREDENTIALS, EDUCATION, EXPERIENCE, LEADERSHIP, SKILL_GROUPS } from '../data/portfolio'
import { useSound } from '../lib/soundContext'
import { Highlight } from './Highlight'

export function ExperienceSection({ onOpenResume }: { onOpenResume: () => void }) {
  const { play } = useSound()

  return (
    <section id="experience" className="mx-auto max-w-5xl scroll-mt-20 border-t border-[var(--border)] px-5 py-16 sm:px-8 sm:py-20">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr]">
        {/* Experience & Education */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono-tech text-xs uppercase tracking-widest text-[var(--ink-muted)]">
            03 / Background
          </p>
          <h2 className="font-serif-display mt-1 text-3xl text-[var(--ink)] sm:text-4xl">
            Experience &amp; <Highlight delay={0.15}>foundation</Highlight>.
          </h2>

          {/* Experience */}
          <div className="mt-8 space-y-6">
            {EXPERIENCE.map((exp) => (
              <div key={exp.org} className="border-l border-[var(--border-strong)] pl-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-[var(--ink)]">{exp.role}</h3>
                  <span className="font-mono-tech text-xs text-[var(--ink-muted)]">{exp.period}</span>
                </div>
                <p className="text-sm text-[var(--ink-secondary)]">
                  {exp.org} · {exp.location}
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[var(--ink-secondary)]">
                  {exp.points.map((pt) => (
                    <li key={pt} className="leading-relaxed">
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Education */}
            <div className="border-l border-[var(--border)] pl-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-[var(--ink)]">{EDUCATION.institution}</h3>
                <span className="font-mono-tech text-xs text-[var(--ink-muted)]">{EDUCATION.period}</span>
              </div>
              <p className="text-sm text-[var(--ink-secondary)]">
                {EDUCATION.degree} · {EDUCATION.location}
              </p>
              <p className="font-mono-tech mt-1.5 text-xs text-[var(--ink)]">{EDUCATION.grade}</p>
            </div>

            {/* Leadership */}
            {LEADERSHIP.map((item) => (
              <div key={item.role} className="border-l border-[var(--border)] pl-5">
                <h3 className="text-base font-semibold text-[var(--ink)]">{item.role}</h3>
                <p className="text-sm text-[var(--ink-secondary)]">{item.org}</p>
                <ul className="mt-2.5 space-y-1.5 text-sm text-[var(--ink-secondary)]">
                  {item.points.map((pt) => (
                    <li key={pt} className="leading-relaxed">
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Certifications & Problem Solving */}
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                Certifications &amp; Activities
              </p>
              <ul className="mt-2.5 space-y-1.5 text-sm text-[var(--ink-secondary)]">
                {CREDENTIALS.map((cred) => (
                  <li key={cred}>{cred}</li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => {
                play('open')
                onOpenResume()
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--card-bg)] px-4 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface)]"
            >
              <FileText className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
              <span>Preview Resume (PDF)</span>
            </button>
          </div>
        </motion.div>

        {/* Technical Stack */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono-tech text-xs uppercase tracking-widest text-[var(--ink-muted)]">
            04 / Capabilities
          </p>
          <h2 className="font-serif-display mt-1 text-3xl text-[var(--ink)] sm:text-4xl">
            Technical stack.
          </h2>

          <div className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {SKILL_GROUPS.map((group) => (
              <div key={group.label} className="grid gap-2 py-4 sm:grid-cols-[170px_1fr] sm:items-baseline">
                <span className="font-mono-tech text-xs font-medium text-[var(--ink-muted)]">
                  {group.label}
                </span>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-[var(--ink)]">
                  {group.items.map((item, idx) => (
                    <span key={item}>
                      {item}
                      {idx < group.items.length - 1 && (
                        <span className="ml-3 text-[var(--ink-muted)]">·</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
