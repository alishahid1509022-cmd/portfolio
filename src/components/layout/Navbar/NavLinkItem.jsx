import { motion } from 'framer-motion'
import { cn } from '@/utils'

function NavLinkItem({
  link,
  isActive,
  onNavigate,
  layoutId = 'navbar-active-indicator',
  className,
  variant = 'desktop',
}) {
  const isDesktop = variant === 'desktop'

  return (
    <a
      href={link.href}
      onClick={(event) => onNavigate(event, link)}
      className={cn(
        'relative font-sans font-medium transition-default focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary',
        isDesktop
          ? 'px-1 py-2 text-body-sm'
          : 'block rounded-lg px-4 py-3 text-body-md',
        isActive
          ? 'text-primary'
          : 'text-foreground-muted hover:text-foreground',
        !isDesktop && isActive && 'bg-primary-subtle',
        !isDesktop && !isActive && 'hover:bg-surface-elevated',
        className,
      )}
      aria-current={isActive ? 'true' : undefined}
    >
      <motion.span
        className="relative z-10"
        whileHover={isDesktop ? { y: -1 } : undefined}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        {link.label}
      </motion.span>

      {isActive && isDesktop && (
        <motion.span
          layoutId={layoutId}
          className="absolute inset-x-0 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-primary to-transparent"
          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
          aria-hidden="true"
        />
      )}

      {isActive && isDesktop && (
        <motion.span
          layoutId={`${layoutId}-glow`}
          className="absolute inset-x-2 -bottom-1 h-3 bg-primary/10 blur-md"
          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
          aria-hidden="true"
        />
      )}
    </a>
  )
}

export default NavLinkItem
