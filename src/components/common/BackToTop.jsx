import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaArrowUp } from 'react-icons/fa6'
import { scrollToTop } from '@/utils'

const SHOW_THRESHOLD = 480

/**
 * Floating "back to top" button — appears once the user has scrolled
 * past the hero, fixed to the bottom-right corner on all screen sizes.
 */
function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let frameId = null

    const update = () => {
      setVisible(window.scrollY > SHOW_THRESHOLD)
    }

    const handleScroll = () => {
      if (frameId) return
      frameId = requestAnimationFrame(() => {
        update()
        frameId = null
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    update()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={() => scrollToTop()}
          aria-label="Back to top"
          className="fixed bottom-6 right-5 z-40 flex size-11 items-center justify-center rounded-full border border-border-accent bg-surface/80 text-primary shadow-elevated backdrop-blur-xl transition-default hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:bottom-8 sm:right-8"
          initial={{ opacity: 0, scale: 0.6, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 12 }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.92 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          <FaArrowUp className="size-4" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

export default BackToTop
