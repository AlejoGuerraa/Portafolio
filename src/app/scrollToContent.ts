export function scrollToContent(selector: string): void {
  const content = document.querySelector<HTMLElement>(selector)
  if (!content) return

  const headerHeight = document.querySelector<HTMLElement>('.site-header')?.offsetHeight ?? 0
  const top = content.getBoundingClientRect().top + window.scrollY - headerHeight
  window.scrollTo({ top, behavior: 'smooth' })
}
