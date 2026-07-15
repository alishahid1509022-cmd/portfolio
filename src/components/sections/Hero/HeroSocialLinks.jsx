import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa6'
import { cn } from '@/utils'

const ICONS = {
  github: FaGithub,
  linkedin: FaLinkedin,
  email: FaEnvelope,
}

function HeroSocialLinks({ links, className }) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      {links.map((link, index) => {
        const Icon = ICONS[link.icon]
        const isExternal = link.href.startsWith('http')

        return (
          <motion.a
            key={link.id}
            href={link.href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            aria-label={link.label}
            className="hover-border-accent flex size-11 items-center justify-center rounded-full border border-border bg-surface-elevated text-foreground-muted transition-default hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.9 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -3, boxShadow: 'var(--shadow-glow-sm)' }}
            whileTap={{ scale: 0.94 }}
          >
            {Icon && <Icon className="size-[1.1rem]" />}
          </motion.a>
        )
      })}
    </div>
  )
}

export default HeroSocialLinks
