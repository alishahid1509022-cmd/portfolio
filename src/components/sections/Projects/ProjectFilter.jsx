import { motion } from 'framer-motion'
import { cn } from '@/utils'

function ProjectFilter({ categories, activeId, onChange }) {
  return (
    <div
      className="flex flex-wrap items-center justify-center gap-2"
      role="tablist"
      aria-label="Filter projects by category"
    >
      {categories.map((category) => {
        const isActive = category.id === activeId

        return (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(category.id)}
            className={cn(
              'relative rounded-full px-5 py-2 text-body-sm font-medium transition-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
              isActive ? 'text-primary-foreground' : 'text-foreground-muted hover:text-foreground',
            )}
          >
            {isActive && (
              <motion.span
                layoutId="project-filter-pill"
                className="absolute inset-0 rounded-full bg-primary shadow-glow-sm"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative z-10">{category.label}</span>
          </button>
        )
      })}
    </div>
  )
}

export default ProjectFilter
