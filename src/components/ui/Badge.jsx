import { badgeClass } from './badge.variants'

function Badge({ variant, size, className, children, dot = false, ...props }) {
  return (
    <span className={badgeClass({ variant, size, className })} {...props}>
      {dot && (
        <span
          className="size-1.5 shrink-0 rounded-full bg-current opacity-80"
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  )
}

export default Badge
