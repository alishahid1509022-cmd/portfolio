import { useCallback, useEffect, useState } from 'react'

function getSectionTop(element) {
  return element.getBoundingClientRect().top + window.scrollY
}

/**
 * Tracks which section id is currently active based on scroll position.
 * Returns [activeId, setActiveId] — call setActiveId on programmatic nav clicks.
 */
export function useScrollSpy(sectionIds, { offset = 72, tolerance = 32 } = {}) {
  const [activeId, setActiveId] = useState(() => sectionIds[0] ?? '')

  const update = useCallback(() => {
    if (sectionIds.length === 0) return

    const probe = window.scrollY + offset
    let current = sectionIds[0]

    for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
      const id = sectionIds[i]
      const el = document.getElementById(id)
      if (!el) continue

      if (getSectionTop(el) <= probe + tolerance) {
        current = id
        break
      }
    }

    setActiveId(current)
  }, [sectionIds, offset, tolerance])

  useEffect(() => {
    if (sectionIds.length === 0) return

    let ticking = false

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(() => {
          update()
          ticking = false
        })
      }
    }

    const rafId = requestAnimationFrame(update)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [sectionIds, update])

  return [activeId, setActiveId]
}
