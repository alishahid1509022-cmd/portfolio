import { createVariants } from '@/utils/variants'

export const buttonClass = createVariants({
  base: [
    'inline-flex items-center justify-center gap-2',
    'font-sans font-medium whitespace-nowrap',
    'rounded-lg border border-transparent',
    'transition-default cursor-pointer',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
    'disabled:pointer-events-none disabled:opacity-40',
  ].join(' '),
  variants: {
    primary: [
      'bg-primary text-primary-foreground',
      'shadow-sm hover:bg-primary-hover hover:shadow-glow-sm',
      'active:bg-primary-active',
    ].join(' '),
    secondary: [
      'bg-surface-elevated text-foreground border-border',
      'shadow-inner hover:bg-surface-hover hover:border-border-strong',
    ].join(' '),
    outline: [
      'bg-transparent text-foreground border-border',
      'hover:border-border-accent hover:bg-primary-subtle hover:text-primary',
    ].join(' '),
    ghost: [
      'bg-transparent text-foreground-muted border-transparent',
      'hover:bg-surface-elevated hover:text-foreground',
    ].join(' '),
    accent: [
      'bg-accent-muted text-accent border-border-accent',
      'hover:bg-accent/20 hover:text-accent-hover',
    ].join(' '),
    destructive: [
      'bg-error-muted text-error border-transparent',
      'hover:bg-error/20',
    ].join(' '),
    link: [
      'bg-transparent text-primary border-transparent p-0 h-auto',
      'hover:text-primary-hover underline-offset-4 hover:underline',
    ].join(' '),
  },
  sizes: {
    sm: 'h-8 px-3 text-body-sm rounded-md',
    md: 'h-10 px-5 text-body-sm',
    lg: 'h-12 px-7 text-body-md rounded-xl',
    icon: 'size-10 p-0',
    'icon-sm': 'size-8 p-0 rounded-md',
  },
  defaults: { variant: 'primary', size: 'md' },
})
