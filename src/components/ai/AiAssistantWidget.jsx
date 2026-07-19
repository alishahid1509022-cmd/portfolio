import { lazy, Suspense, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaWandMagicSparkles, FaXmark } from 'react-icons/fa6'

const AiAssistantPanel = lazy(() => import('./AiAssistantPanel'))

/**
 * Floating AI portfolio assistant (bottom-left). Complements the human
 * live-chat bubble on the bottom-right.
 */
function AiAssistantWidget() {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-20 left-5 z-40 sm:bottom-24 sm:left-8">
      <AnimatePresence>
        {open && (
          <motion.div
            key="ai-panel"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 flex h-[min(28rem,70vh)] w-[min(22rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-elevated"
            role="dialog"
            aria-label="AI portfolio assistant"
          >
            <div className="flex items-center justify-between border-b border-border-subtle bg-surface-elevated/60 px-4 py-3">
              <div>
                <p className="text-body-sm font-semibold text-foreground">Ask Ali&apos;s AI</p>
                <p className="text-caption text-foreground-subtle">Ask about my work</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex size-8 items-center justify-center rounded-lg text-foreground-subtle transition-colors hover:bg-surface hover:text-foreground"
                aria-label="Close AI assistant"
              >
                <FaXmark className="size-4" />
              </button>
            </div>

            <Suspense
              fallback={
                <div className="flex flex-1 items-center justify-center">
                  <div className="size-6 animate-spin rounded-full border-2 border-border-strong border-t-primary" />
                </div>
              }
            >
              <AiAssistantPanel />
            </Suspense>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex size-12 items-center justify-center rounded-full border border-border-accent bg-surface text-primary shadow-elevated transition-default hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        aria-label={open ? 'Close AI assistant' : 'Open AI assistant'}
        aria-expanded={open}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
      >
        {open ? <FaXmark className="size-5" /> : <FaWandMagicSparkles className="size-5" />}
      </motion.button>
    </div>
  )
}

export default AiAssistantWidget
