import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface HighlightProps {
  children: ReactNode
  delay?: number
  italic?: boolean
}

/**
 * Editorial marker-sweep highlight behind key typography phrases.
 */
export function Highlight({ children, delay = 0.25, italic = true }: HighlightProps) {
  return (
    <span className={`relative isolate inline-block px-1 ${italic ? 'italic' : ''}`}>
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
        style={{ originX: 0 }}
        className="absolute inset-x-0 bottom-[0.08em] top-[0.22em] z-0 rounded-[3px] bg-[var(--highlight)]"
      />
      <span className="relative z-10">{children}</span>
    </span>
  )
}
