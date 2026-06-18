import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

/** The site-wide easing signature: expo-out, borrowed from the reference site. */
export const EASE = [0.16, 1, 0.3, 1] as const

interface RevealProps {
  children: ReactNode
  /** Extra delay in seconds, used for staggering siblings. */
  delay?: number
  /** Initial vertical offset in px. */
  y?: number
  className?: string
}

/**
 * Scroll-triggered reveal: fades in and rises once when the element enters
 * the viewport. Disabled entirely under prefers-reduced-motion.
 */
export function Reveal({ children, delay = 0, y = 22, className }: RevealProps) {
  const reduced = useReducedMotion()
  if (reduced) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}
