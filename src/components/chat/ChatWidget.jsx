import { lazy, Suspense, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaComments, FaXmark } from 'react-icons/fa6'

// Lazy so the Supabase SDK is only downloaded when someone opens chat —
// keeps the initial homepage bundle lean.
const VisitorChatPanel = lazy(() => import('./VisitorChatPanel'))

function ChatWidget() {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-20 right-5 z-40 sm:bottom-24 sm:right-8">
      <AnimatePresence>
        {open && (
          <motion.div
            key="chat-panel"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 flex h-[min(28rem,70vh)] w-[min(22rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-elevated"
            role="dialog"
            aria-label="Live chat"
          >
            <div className="flex items-center justify-between border-b border-border-subtle bg-surface-elevated/60 px-4 py-3">
              <div>
                <p className="text-body-sm font-semibold text-foreground">Chat with Ali</p>
                <p className="text-caption text-foreground-subtle">Usually replies soon</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex size-8 items-center justify-center rounded-lg text-foreground-subtle transition-colors hover:bg-surface hover:text-foreground"
                aria-label="Close chat"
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
              <VisitorChatPanel />
            </Suspense>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-glow-sm transition-default hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        aria-label={open ? 'Close live chat' : 'Open live chat'}
        aria-expanded={open}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
      >
        {open ? <FaXmark className="size-5" /> : <FaComments className="size-5" />}
      </motion.button>
    </div>
  )
}

export default ChatWidget
