import { createVariants } from '@/utils/variants'

export const badgeClass = createVariants({
  base: [
    'inline-flex items-center justify-center gap-1',
    'font-sans font-medium whitespace-nowrap',
    'rounded-full border transition-fast',
  ].join(' '),
  variants: {
    default: 'bg-surface-elevated text-foreground-muted border-border',
    primary: 'bg-primary-muted text-primary border-border-accent',
    accent: 'bg-accent-muted text-accent border-border-accent',
    success: 'bg-success-muted text-success border-transparent',
    warning: 'bg-warning-muted text-warning border-transparent',
    error: 'bg-error-muted text-error border-transparent',
    info: 'bg-info-muted text-info border-transparent',
    outline: 'bg-transparent text-foreground-muted border-border hover:border-border-strong',
  },
  sizes: {
    sm: 'h-5 px-2 text-[0.625rem] tracking-wide uppercase',
    md: 'h-6 px-2.5 text-caption',
    lg: 'h-7 px-3 text-body-sm',
  },
  defaults: { variant: 'default', size: 'md' },
})
