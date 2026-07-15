import { motion } from 'framer-motion'

/**
 * Layered ambient background: soft moving blobs + faint grid + vignette.
 * Purely decorative — sits behind hero content with -z-10.
 */
function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 60% 60% at 50% 40%, black 0%, transparent 80%)',
        }}
      />

      <motion.div
        className="animate-blob absolute -left-32 top-10 size-[26rem] rounded-full bg-primary/10 blur-[100px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      />
      <motion.div
        className="animate-blob absolute -right-24 top-32 size-[22rem] rounded-full bg-accent/10 blur-[100px]"
        style={{ animationDelay: '2s' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
      />
      <motion.div
        className="animate-blob absolute bottom-0 left-1/3 size-[20rem] rounded-full bg-primary/[0.06] blur-[100px]"
        style={{ animationDelay: '4s' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.4 }}
      />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,transparent_0%,var(--color-background)_100%)]" />
    </div>
  )
}

export default HeroBackground
