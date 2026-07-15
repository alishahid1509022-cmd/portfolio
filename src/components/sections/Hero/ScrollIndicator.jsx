import { motion } from 'framer-motion'

function ScrollIndicator({ targetId = 'about' }) {
  const handleClick = (event) => {
    event.preventDefault()
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <motion.a
      href={`#${targetId}`}
      onClick={handleClick}
      className="group absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      aria-label="Scroll to next section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 1.4 }}
    >
      <span className="text-overline text-foreground-subtle transition-default group-hover:text-primary">
        Scroll
      </span>
      <span className="flex h-9 w-6 items-start justify-center rounded-full border border-border-strong p-1.5 transition-default group-hover:border-border-accent">
        <span className="animate-scroll-bounce size-1.5 rounded-full bg-primary" />
      </span>
    </motion.a>
  )
}

export default ScrollIndicator
