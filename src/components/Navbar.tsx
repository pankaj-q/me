import { motion } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'
import { useSound } from '../lib/soundContext'

const NAV_LINKS = [
  { label: 'Intro', href: '#intro' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const { enabled, toggle, play } = useSound()

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-white/88 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          onClick={() => play('click')}
          className="flex items-center gap-2.5 text-sm font-medium tracking-tight text-[var(--ink)]"
        >
          <span className="font-serif-display text-xl italic">pk.</span>
          <span className="hidden text-[var(--ink-secondary)] sm:inline">Pankaj Kumar</span>
        </a>

        <nav className="flex items-center gap-5 sm:gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => play('click')}
              className="text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)] sm:text-sm"
            >
              {item.label}
            </a>
          ))}

          <button
            type="button"
            onClick={toggle}
            aria-label={enabled ? 'Mute interface sounds' : 'Enable interface sounds'}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)]"
          >
            {enabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5 text-[var(--ink-muted)]" />}
            <span className="hidden sm:inline">{enabled ? 'Sound on' : 'Muted'}</span>
            {enabled && (
              <span className="flex items-end gap-[2px]" aria-hidden="true">
                {[0, 1, 2].map((bar) => (
                  <motion.span
                    key={bar}
                    animate={{ height: ['4px', '10px', '5px'] }}
                    transition={{
                      duration: 1.1,
                      repeat: Infinity,
                      delay: bar * 0.18,
                      ease: 'easeInOut',
                    }}
                    className="w-[1.5px] rounded-full bg-[var(--ink)]"
                  />
                ))}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  )
}
