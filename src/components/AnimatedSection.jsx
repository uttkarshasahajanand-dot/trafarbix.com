import { motion, useReducedMotion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

/** Subtle fade and slide-in on scroll. Renders plainly when the user prefers reduced motion. */
export default function AnimatedSection({ children, className = '', delay = 0, direction = 'up', distance = 24, duration = 0.5 }) {
  const reduce = useReducedMotion()
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  if (reduce) return <div className={className}>{children}</div>
  const offset = {
    up: { y: distance, x: 0 },
    down: { y: -distance, x: 0 },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
  }[direction]
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...offset }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, ...offset }}
      transition={{ duration, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
