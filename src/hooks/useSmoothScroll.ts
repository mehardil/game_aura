// Native scrolling is used intentionally: it has zero input lag on every
// browser and touch device. These helpers only centralise scroll behaviour.

export function scrollToTop(immediate = true) {
  window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' })
}

export function scrollToId(id: string) {
  const element = document.getElementById(id)
  if (!element) return
  const offset = 92
  const top = element.getBoundingClientRect().top + window.scrollY - offset
  window.scrollTo({ top, behavior: 'smooth' })
}

export function useSmoothScroll() {
  // Kept as a hook so callers stay unchanged. Native scrolling needs no setup.
}
