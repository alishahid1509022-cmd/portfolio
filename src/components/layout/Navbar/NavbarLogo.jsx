import { motion } from 'framer-motion'
import { cn } from '@/utils'

function NavbarLogo({ href = '#home', text, monogram, className }) {
  const letter = monogram ?? text?.charAt(0)?.toUpperCase() ?? 'P'

  return (
    <motion.a
      href={href}
      className={cn('group flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary', className)}
      aria-label={`${text} — go to home`}
      whileTap={{ scale: 0.98 }}
    >
      <motion.span
        className="relative flex size-9 items-center justify-center overflow-hidden rounded-lg border border-border-accent bg-primary-subtle font-display text-base font-semibold text-primary"
        initial={{ opacity: 0, rotate: -12, scale: 0.8 }}
        animate={{ opacity: 1, rotate: 0, scale: 1 }}
        whileHover={{ scale: 1.06, boxShadow: 'var(--shadow-glow-sm)' }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.span
          className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100"
          transition={{ duration: 0.3 }}
        />
        <motion.span
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {letter}
        </motion.span>
      </motion.span>

      <motion.span
        className="hidden font-display text-lg font-semibold tracking-tight text-foreground sm:block"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.12, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        {text}
      </motion.span>
    </motion.a>
  )
}

export default NavbarLogo
