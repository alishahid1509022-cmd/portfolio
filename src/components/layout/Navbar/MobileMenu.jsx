import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { cn } from '@/utils'
import { buttonClass } from '@/components/ui/button.variants'
import { ThemeToggle } from '@/components/ui'
import NavLinkItem from './NavLinkItem'

const menuVariants = {
  hidden: { opacity: 0, height: 0 },
  visible: {
    opacity: 1,
    height: 'auto',
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] },
  },
}

const listVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
  },
}

function MobileMenu({
  open,
  links,
  activeSection,
  resume,
  onNavigate,
  onClose,
  id,
}) {
  const panelRef = useRef(null)

  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab' || !panelRef.current) return

      const focusable = panelRef.current.querySelectorAll(
        'a[href], button:not([disabled])',
      )
      const elements = Array.from(focusable)
      if (elements.length === 0) return

      const first = elements[0]
      const last = elements[elements.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  useEffect(() => {
    if (open && panelRef.current) {
      const firstLink = panelRef.current.querySelector('a[href]')
      firstLink?.focus()
    }
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            className="fixed inset-0 z-40 bg-background/60 backdrop-blur-sm lg:hidden"
            aria-label="Close menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />

          <motion.div
            id={id}
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className={cn(
              'fixed inset-x-0 top-[4.5rem] z-50 overflow-hidden border-b border-border-subtle lg:hidden',
              'bg-background/90 backdrop-blur-xl',
            )}
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <motion.nav
              className="container-app flex flex-col gap-1 py-4"
              variants={listVariants}
              initial="hidden"
              animate="visible"
            >
              {links.map((link) => (
                <motion.div key={link.id} variants={itemVariants}>
                  <NavLinkItem
                    link={link}
                    isActive={activeSection === link.id}
                    onNavigate={(event, item) => {
                      onNavigate(event, item)
                      onClose()
                    }}
                    layoutId="navbar-mobile-active-indicator"
                    variant="mobile"
                  />
                </motion.div>
              ))}

              <motion.div variants={itemVariants} className="mt-3 flex items-center gap-3 px-4">
                <a
                  href={resume.href}
                  download={resume.download || undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass({ variant: 'primary', size: 'md', className: 'flex-1' })}
                  onClick={onClose}
                >
                  {resume.label}
                </a>
                <ThemeToggle />
              </motion.div>
            </motion.nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default MobileMenu
