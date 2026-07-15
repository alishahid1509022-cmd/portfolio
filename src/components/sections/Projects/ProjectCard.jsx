import { memo } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaArrowUpRightFromSquare, FaFolderOpen } from 'react-icons/fa6'
import { Badge, TechBadge } from '@/components/ui'
import { getTech } from '@/data'
import { buttonClass } from '@/components/ui/button.variants'

const ACCENTS = {
  primary: {
    gradient: 'from-primary/25 via-primary/5 to-transparent',
    ring: 'border-border-accent',
  },
  accent: {
    gradient: 'from-accent/25 via-accent/5 to-transparent',
    ring: 'border-border-accent',
  },
}

function ProjectCard({ project }) {
  const accent = ACCENTS[project.accent] ?? ACCENTS.primary
  const primaryTech = getTech(project.stack[0])

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.94, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: -8 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border ${accent.ring} bg-surface shadow-card transition-default hover:shadow-elevated`}
    >
      <div className={`relative aspect-video overflow-hidden bg-gradient-to-br ${accent.gradient} bg-surface-elevated`}>
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
          aria-hidden="true"
        />

        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="flex size-16 items-center justify-center rounded-2xl border border-border-subtle bg-background/60 backdrop-blur-sm"
            whileHover={{ scale: 1.08, rotate: 4 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <FaFolderOpen className="size-7 text-primary/80" aria-hidden="true" />
          </motion.div>
        </div>

        <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full border border-border-subtle bg-background/70 px-2.5 py-1 backdrop-blur-sm">
          <primaryTech.icon className="size-3" style={{ color: primaryTech.color }} aria-hidden="true" />
          <span className="text-caption font-medium text-foreground-muted">{primaryTech.label}</span>
        </div>

        <div className="absolute inset-0 flex items-center justify-center gap-3 bg-background/70 opacity-0 backdrop-blur-sm transition-default group-hover:opacity-100">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.name} source on GitHub`}
            className="flex size-11 items-center justify-center rounded-full border border-border-strong bg-surface-elevated text-foreground transition-default hover:border-border-accent hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <FaGithub className="size-4" />
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open live demo of ${project.name}`}
            className="flex size-11 items-center justify-center rounded-full border border-border-strong bg-surface-elevated text-foreground transition-default hover:border-border-accent hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <FaArrowUpRightFromSquare className="size-4" />
          </a>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-heading-sm">{project.name}</h3>
        <p className="text-body-sm mt-2 text-foreground-muted">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((techKey) => (
            <TechBadge key={techKey} techKey={techKey} size="sm" />
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.features.map((feature) => (
            <Badge key={feature} variant="outline" size="sm">
              {feature}
            </Badge>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass({ variant: 'outline', size: 'sm', className: 'flex-1' })}
          >
            <FaGithub className="size-3.5" />
            Code
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass({ variant: 'primary', size: 'sm', className: 'flex-1' })}
          >
            Live Demo
            <FaArrowUpRightFromSquare className="size-3" />
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export default memo(ProjectCard)
