import { createVariants } from '@/utils/variants'

export const inputClass = createVariants({
  base: [
    'w-full font-sans text-foreground placeholder:text-foreground-faint',
    'rounded-lg border bg-surface-elevated',
    'transition-default',
    'focus:outline-none focus:border-border-accent focus:ring-2 focus:ring-primary/15',
    'disabled:cursor-not-allowed disabled:opacity-40',
  ].join(' '),
  variants: {
    default: 'border-border hover:border-border-strong',
    error: 'border-error/50 focus:border-error focus:ring-error/15',
    success: 'border-success/50 focus:border-success focus:ring-success/15',
  },
  sizes: {
    sm: 'h-8 px-3 text-body-sm',
    md: 'h-10 px-4 text-body-sm',
    lg: 'h-12 px-4 text-body-md',
  },
  defaults: { variant: 'default', size: 'md' },
})

export const labelClass = createVariants({
  base: 'block font-sans font-medium text-foreground-muted',
  variants: {
    default: '',
    required: "after:ml-0.5 after:text-error after:content-['*']",
  },
  sizes: {
    sm: 'text-caption mb-1.5',
    md: 'text-body-sm mb-2',
    lg: 'text-body-md mb-2',
  },
  defaults: { variant: 'default', size: 'md' },
})
