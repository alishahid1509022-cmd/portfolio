import { motion } from 'framer-motion'
import { cn } from '@/utils'

/**
 * Profile picture placeholder: gradient-ringed avatar with pulsing halo.
 * Swap the inner content for an <img> once a real photo is available.
 */
function ProfileAvatar({ initials = 'AS', src, alt = 'Profile photo', className }) {
  return (
    <motion.div
      className={cn('relative mx-auto flex items-center justify-center', className)}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
    >
      <span className="absolute inset-0 rounded-full bg-primary/20 blur-2xl" aria-hidden="true" />

      <span
        className="absolute inset-[-10px] rounded-full border border-primary/25 animate-ring-pulse"
        aria-hidden="true"
      />
      <span
        className="absolute inset-[-10px] rounded-full border border-primary/20 animate-ring-pulse"
        style={{ animationDelay: '1.2s' }}
        aria-hidden="true"
      />

      <div className="relative size-40 rounded-full bg-gradient-to-br from-primary via-accent to-primary p-[3px] shadow-glow sm:size-48 lg:size-56">
        <div className="flex size-full items-center justify-center overflow-hidden rounded-full bg-surface-elevated">
          {src ? (
            <img src={src} alt={alt} className="size-full object-cover" />
          ) : (
            <span className="font-display text-4xl font-semibold text-gradient sm:text-5xl">
              {initials}
            </span>
          )}
        </div>
      </div>

      <motion.span
        className="absolute -bottom-1 right-4 flex items-center gap-1.5 rounded-full border border-border-accent bg-background px-3 py-1.5 shadow-card sm:right-6"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-pulse-soft rounded-full bg-success" />
          <span className="relative inline-flex size-2 rounded-full bg-success" />
        </span>
        <span className="text-caption font-medium text-foreground-muted">Open to work</span>
      </motion.span>
    </motion.div>
  )
}

export default ProfileAvatar
