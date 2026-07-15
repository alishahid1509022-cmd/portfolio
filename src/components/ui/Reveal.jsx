import { motion } from 'framer-motion'

const DIRECTIONS = {
  up: { y: 24, x: 0 },
  down: { y: -24, x: 0 },
  left: { y: 0, x: 24 },
  right: { y: 0, x: -24 },
  none: { y: 0, x: 0 },
}

/**
 * Scroll-triggered reveal wrapper — fades + slides children into view once,
 * the first time they enter the viewport. Use for consistent scroll animations
 * across all sections instead of hand-rolling whileInView props everywhere.
 */
function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.6,
  amount = 0.2,
  once = true,
  as: Component = motion.div,
  className,
  ...props
}) {
  const offset = DIRECTIONS[direction] ?? DIRECTIONS.up

  return (
    <Component
      className={className}
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      {...props}
    >
      {children}
    </Component>
  )
}

export default Reveal
