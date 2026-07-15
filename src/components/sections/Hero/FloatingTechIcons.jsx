import { motion } from 'framer-motion'
import {
  SiReact,
  SiNodedotjs,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiGit,
} from 'react-icons/si'

const ICONS = {
  react: SiReact,
  node: SiNodedotjs,
  javascript: SiJavascript,
  typescript: SiTypescript,
  tailwind: SiTailwindcss,
  mongodb: SiMongodb,
  express: SiExpress,
  git: SiGit,
}

/**
 * Positions are percentage-based so icons scale with the hero container.
 * Alternates float / float-reverse animations for organic movement.
 */
const LAYOUT = [
  { id: 'react', top: '12%', left: '6%', size: 'lg', reverse: false, delay: 0 },
  { id: 'node', top: '68%', left: '4%', size: 'md', reverse: true, delay: 0.6 },
  { id: 'typescript', top: '20%', left: '90%', size: 'md', reverse: true, delay: 0.3 },
  { id: 'tailwind', top: '78%', left: '88%', size: 'lg', reverse: false, delay: 0.9 },
  { id: 'javascript', top: '4%', left: '46%', size: 'sm', reverse: false, delay: 1.2 },
  { id: 'mongodb', top: '50%', left: '95%', size: 'sm', reverse: true, delay: 0.15 },
  { id: 'express', top: '92%', left: '38%', size: 'sm', reverse: false, delay: 0.75 },
  { id: 'git', top: '38%', left: '2%', size: 'sm', reverse: true, delay: 1.05 },
]

const SIZE_CLASSES = {
  sm: 'size-10 text-lg',
  md: 'size-12 text-xl',
  lg: 'size-14 text-2xl',
}

function FloatingTechIcons({ items }) {
  const byId = Object.fromEntries(items.map((item) => [item.id, item]))

  return (
    <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
      {LAYOUT.map(({ id, top, left, size, reverse, delay }, index) => {
        const item = byId[id]
        if (!item) return null

        const Icon = ICONS[item.icon]
        if (!Icon) return null

        return (
          <motion.div
            key={id}
            className={`absolute flex ${SIZE_CLASSES[size]} items-center justify-center rounded-2xl border border-border-subtle bg-surface/60 text-foreground-muted shadow-card backdrop-blur-md ${reverse ? 'animate-float-reverse' : 'animate-float'}`}
            style={{ top, left }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.8 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ scale: 1.15, color: 'var(--color-primary)', borderColor: 'var(--color-border-accent)' }}
          >
            <Icon style={{ animationDelay: `${delay}s` }} />
          </motion.div>
        )
      })}
    </div>
  )
}

export default FloatingTechIcons
