import { motion, useScroll, useSpring } from 'framer-motion'

/**
 * Thin gradient bar fixed to the very top of the viewport, tracking scroll
 * progress through the whole page. Sits above the navbar (z-[60]).
 */
function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    mass: 0.3,
  })

  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-primary via-accent to-primary"
      style={{ scaleX }}
      aria-hidden="true"
    />
  )
}

export default ScrollProgressBar
