/**
 * Merge class names, filtering falsy values.
 * Lightweight alternative to clsx — extend if conditional logic grows.
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}
