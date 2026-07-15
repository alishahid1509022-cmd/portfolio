import { cn } from '@/utils'
import { inputClass, labelClass } from './input.variants'

function Label({ variant, size, className, children, htmlFor, ...props }) {
  return (
    <label
      htmlFor={htmlFor}
      className={labelClass({ variant, size, className })}
      {...props}
    >
      {children}
    </label>
  )
}

function Input({
  variant,
  size,
  className,
  error,
  ...props
}) {
  const resolvedVariant = error ? 'error' : variant

  return (
    <input
      className={inputClass({ variant: resolvedVariant, size, className })}
      aria-invalid={error ? true : undefined}
      {...props}
    />
  )
}

function Textarea({
  variant,
  size = 'md',
  className,
  error,
  rows = 4,
  ...props
}) {
  const resolvedVariant = error ? 'error' : variant

  const sizeClasses = {
    sm: 'px-3 py-2 text-body-sm min-h-20',
    md: 'px-4 py-3 text-body-sm min-h-28',
    lg: 'px-4 py-3 text-body-md min-h-32',
  }

  return (
    <textarea
      rows={rows}
      className={cn(
        inputClass({ variant: resolvedVariant, size: undefined }),
        sizeClasses[size],
        'h-auto resize-y',
        className,
      )}
      aria-invalid={error ? true : undefined}
      {...props}
    />
  )
}

function InputHelper({ className, error, children, ...props }) {
  return (
    <p
      className={cn(
        'mt-1.5 text-caption',
        error ? 'text-error' : 'text-foreground-subtle',
        className,
      )}
      {...props}
    >
      {children}
    </p>
  )
}

function InputField({
  id,
  label,
  required,
  helper,
  error,
  size,
  className,
  inputClassName,
  ...inputProps
}) {
  const fieldId = id || inputProps.name

  return (
    <div className={cn('w-full', className)}>
      {label && (
        <Label htmlFor={fieldId} variant={required ? 'required' : 'default'} size={size}>
          {label}
        </Label>
      )}
      <Input
        id={fieldId}
        size={size}
        error={error}
        className={inputClassName}
        {...inputProps}
      />
      {(helper || error) && (
        <InputHelper error={typeof error === 'string' ? error : Boolean(error)}>
          {typeof error === 'string' ? error : helper}
        </InputHelper>
      )}
    </div>
  )
}

export {
  Input,
  Textarea,
  Label,
  InputHelper,
  InputField,
}
export default Input
