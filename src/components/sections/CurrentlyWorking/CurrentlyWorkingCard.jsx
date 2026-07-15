import { memo } from 'react'
import { motion } from 'framer-motion'
import { FaBrain, FaLayerGroup, FaCodeBranch, FaBriefcase } from 'react-icons/fa6'
import { Card, Reveal } from '@/components/ui'

const ICONS = {
  ai: FaBrain,
  fullstack: FaLayerGroup,
  oss: FaCodeBranch,
  internship: FaBriefcase,
}

function CurrentlyWorkingCard({ item, index }) {
  const Icon = ICONS[item.icon]

  return (
    <Reveal delay={index * 0.08} className="h-full">
      <Card variant="default" size="lg" hover className="group h-full">
        <div className="flex items-start gap-4">
          <motion.span
            className="relative flex size-11 shrink-0 items-center justify-center rounded-xl border border-border-accent bg-primary-subtle text-primary"
            whileHover={{ scale: 1.08, rotate: -4 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {Icon && <Icon className="size-[1.125rem]" aria-hidden="true" />}
          </motion.span>

          <div className="min-w-0">
            <h3 className="text-heading-sm">{item.title}</h3>
            <p className="text-body-sm mt-2 text-foreground-muted">{item.description}</p>
          </div>
        </div>

        <div className="mt-5 inline-flex items-center gap-2 border-t border-border pt-4 text-caption font-medium text-success">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-pulse-soft rounded-full bg-success" />
            <span className="relative inline-flex size-1.5 rounded-full bg-success" />
          </span>
          In Progress
        </div>
      </Card>
    </Reveal>
  )
}

export default memo(CurrentlyWorkingCard)
