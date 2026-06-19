import { motion, useScroll, useSpring } from 'motion/react'

/** Springy 1px copper hairline pinned to the top of the viewport. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-px origin-left bg-copper/80"
      style={{ scaleX }}
    />
  )
}
