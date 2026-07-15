export function scrollToTop(behavior = 'smooth') {
  window.scrollTo({ top: 0, behavior })
}

export function scrollToSection(id, behavior = 'smooth') {
  document.getElementById(id)?.scrollIntoView({ behavior, block: 'start' })
}
