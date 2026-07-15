import { memo } from 'react'
import { motion } from 'framer-motion'
import { getTech } from '@/data'

function SkillProgressBar({ skillKey, level, index = 0 }) {
  const { label, icon: Icon, color } = getTech(skillKey)

  return (
    <div className="group">
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="flex items-center gap-2.5 text-body-sm font-medium text-foreground">
          <Icon
            className="size-4 shrink-0 transition-transform duration-300 group-hover:scale-110"
            style={{ color }}
            aria-hidden="true"
          />
          {label}
        </span>
        <span className="text-caption font-medium text-foreground-subtle">{level}%</span>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-elevated">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  )
}

export default memo(SkillProgressBar)
