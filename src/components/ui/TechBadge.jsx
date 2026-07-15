import { memo } from 'react'
import { cn } from '@/utils'
import { getTech } from '@/data'

const SIZES = {
  sm: 'gap-1.5 px-2.5 py-1 text-caption',
  md: 'gap-1.5 px-3 py-1 text-caption',
}

const ICON_SIZES = {
  sm: 'size-3',
  md: 'size-3.5',
}

/**
 * Small pill showing a technology's icon + label, colored with its brand hue.
 * Shared across Experience, Projects, and anywhere else tech stacks are listed.
 */
function TechBadge({ techKey, size = 'sm', className }) {
  const { label, icon: Icon, color } = getTech(techKey)

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-border bg-surface-elevated font-medium text-foreground-muted',
        SIZES[size],
        className,
      )}
    >
      <Icon className={ICON_SIZES[size]} style={{ color }} aria-hidden="true" />
      {label}
    </span>
  )
}

export default memo(TechBadge)
