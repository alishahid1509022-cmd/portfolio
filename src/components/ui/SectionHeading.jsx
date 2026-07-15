import { cn } from '@/utils'
import Reveal from './Reveal'

/**
 * Consistent section header: overline + heading + optional description.
 * Used across all page sections to keep spacing/typography uniform.
 */
function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
}) {
  const isCentered = align === 'center'

  return (
    <div
      className={cn(
        'flex flex-col',
        isCentered ? 'items-center text-center' : 'items-start text-left',
        className,
      )}
    >
      {eyebrow && (
        <Reveal>
          <span className="mb-3 inline-flex items-center gap-2 text-overline">
            <span className="accent-line" aria-hidden="true" />
            {eyebrow}
            {isCentered && <span className="accent-line" aria-hidden="true" />}
          </span>
        </Reveal>
      )}

      <Reveal delay={0.08}>
        <h2 className="text-heading-xl text-balance">{title}</h2>
      </Reveal>

      {description && (
        <Reveal delay={0.14}>
          <p className={cn('text-body-lg mt-4 max-w-2xl text-pretty', isCentered && 'mx-auto')}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}

export default SectionHeading
