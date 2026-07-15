import { cn } from '@/utils'
import { cardClass } from './card.variants'

function Card({
  variant,
  size,
  hover = false,
  glow = false,
  className,
  children,
  ...props
}) {
  return (
    <div
      className={cn(
        cardClass({ variant, size }),
        hover && 'hover-lift hover-border-accent cursor-default',
        glow && 'hover-glow',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

function CardHeader({ className, children, ...props }) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)} {...props}>
      {children}
    </div>
  )
}

function CardTitle({ className, children, ...props }) {
  return (
    <h3 className={cn('text-heading-sm text-foreground', className)} {...props}>
      {children}
    </h3>
  )
}

function CardDescription({ className, children, ...props }) {
  return (
    <p className={cn('text-body-sm text-foreground-subtle', className)} {...props}>
      {children}
    </p>
  )
}

function CardContent({ className, children, ...props }) {
  return (
    <div className={cn('mt-4', className)} {...props}>
      {children}
    </div>
  )
}

function CardFooter({ className, children, ...props }) {
  return (
    <div
      className={cn('mt-6 flex items-center gap-3 border-t border-border pt-4', className)}
      {...props}
    >
      {children}
    </div>
  )
}

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
}
export default Card
