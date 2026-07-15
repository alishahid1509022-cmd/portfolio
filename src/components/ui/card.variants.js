import { createVariants } from '@/utils/variants'

export const cardClass = createVariants({
  base: 'rounded-2xl border transition-default',
  variants: {
    default: 'border-border bg-surface shadow-card',
    elevated: 'border-border-subtle bg-surface-elevated shadow-elevated',
    glass: 'border-border-subtle bg-surface/70 backdrop-blur-xl shadow-card',
    outline: 'border-border-strong bg-transparent shadow-none',
    ghost: 'border-transparent bg-transparent shadow-none',
  },
  sizes: {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  },
  defaults: { variant: 'default', size: 'md' },
})
