import { cn } from './cn'

/**
 * Lightweight variant resolver — composes base + variant + size classes.
 *
 * @example
 * const buttonClass = createVariants({
 *   base: 'inline-flex ...',
 *   variants: { primary: 'bg-primary ...', ghost: '...' },
 *   sizes: { sm: 'h-8 ...', md: 'h-10 ...' },
 *   defaults: { variant: 'primary', size: 'md' },
 * })
 * buttonClass({ variant: 'ghost', size: 'sm', className: 'mt-4' })
 */
export function createVariants({ base, variants = {}, sizes = {}, defaults = {} }) {
  return ({ variant, size, className, ..._rest } = {}) => {
    const resolvedVariant = variant ?? defaults.variant ?? Object.keys(variants)[0]
    const resolvedSize = size ?? defaults.size ?? Object.keys(sizes)[0]

    return cn(
      base,
      variants[resolvedVariant],
      sizes[resolvedSize],
      className,
    )
  }
}
