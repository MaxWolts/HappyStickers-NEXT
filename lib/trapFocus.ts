const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled])'

export const trapFocus = (
  event: React.KeyboardEvent<HTMLElement>,
  container: HTMLElement,
) => {
  const focusableElements =
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
  const firstElement = focusableElements[0]
  const lastElement = focusableElements[focusableElements.length - 1]
  const activeElement = document.activeElement

  if (firstElement === undefined) return

  if (event.shiftKey) {
    if (activeElement === firstElement || activeElement === container) {
      event.preventDefault()
      lastElement.focus()
    }
    return
  }

  if (activeElement === lastElement) {
    event.preventDefault()
    firstElement.focus()
  }
}
