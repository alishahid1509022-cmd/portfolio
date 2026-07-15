import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

/**
 * Animates a number from 0 to `target` once the returned ref scrolls into view.
 * Returns [ref, value] — attach ref to the element wrapping the number.
 */
export function useCountUp(target, { duration = 1.4, decimals = 0 } = {}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!isInView) return

    const start = performance.now()
    const from = 0

    let frameId
    const tick = (now) => {
      const elapsed = (now - start) / 1000
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - (1 - progress) ** 3
      const current = from + (target - from) * eased

      setValue(Number(current.toFixed(decimals)))

      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [isInView, target, duration, decimals])

  return [ref, value]
}
