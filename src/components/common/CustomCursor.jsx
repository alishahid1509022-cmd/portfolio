import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], input, textarea, select, [data-cursor="hover"]'

/**
 * Desktop-only custom cursor: a small dot with a trailing ring that grows
 * when hovering interactive elements. Disabled entirely on touch devices
 * and when the user prefers reduced motion.
 */
function checkSupportsCustomCursor() {
  if (typeof window === 'undefined') return false
  const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return supportsFinePointer && !prefersReducedMotion
}

function CustomCursor() {
  const [enabled] = useState(checkSupportsCustomCursor)
  const [isHovering, setIsHovering] = useState(false)
  const [isPointerDown, setIsPointerDown] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 340, damping: 30, mass: 0.4 })
  const ringY = useSpring(y, { stiffness: 340, damping: 30, mass: 0.4 })

  useEffect(() => {
    if (!enabled) return

    document.body.classList.add('custom-cursor-active')

    const handleMove = (event) => {
      x.set(event.clientX)
      y.set(event.clientY)
    }

    const handleOver = (event) => {
      setIsHovering(Boolean(event.target.closest(INTERACTIVE_SELECTOR)))
    }

    const handleDown = () => setIsPointerDown(true)
    const handleUp = () => setIsPointerDown(false)

    window.addEventListener('mousemove', handleMove)
    window.addEventListener('mouseover', handleOver)
    window.addEventListener('mousedown', handleDown)
    window.addEventListener('mouseup', handleUp)

    return () => {
      document.body.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mouseover', handleOver)
      window.removeEventListener('mousedown', handleDown)
      window.removeEventListener('mouseup', handleUp)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <>
      <motion.span
        className="pointer-events-none fixed left-0 top-0 z-[999] size-1.5 rounded-full bg-primary"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: isPointerDown ? 0.6 : 1 }}
        transition={{ duration: 0.15 }}
        aria-hidden="true"
      />
      <motion.span
        className="pointer-events-none fixed left-0 top-0 z-[999] rounded-full border border-primary/50"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: isHovering ? 52 : 28,
          height: isHovering ? 52 : 28,
          opacity: isHovering ? 0.9 : 0.5,
          backgroundColor: isHovering ? 'var(--color-primary-subtle)' : 'transparent',
        }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden="true"
      />
    </>
  )
}

export default CustomCursor
