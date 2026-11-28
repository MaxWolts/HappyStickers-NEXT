'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const CATALOG_HREF = '/#catalogo'
const CATALOG_ID = 'catalogo'
const CATALOG_TITLE_ID = 'catalogo-title'
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

type CatalogLinkProps = Omit<React.ComponentProps<typeof Link>, 'href'> & {
  onNavigate?: () => void
}

const CatalogLink = ({
  onNavigate,
  onClick,
  children,
  ...anchorProps
}: CatalogLinkProps) => {
  const pathname = usePathname()

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    onNavigate?.()

    const catalog = document.getElementById(CATALOG_ID)
    if (pathname !== '/' || catalog === null || event.defaultPrevented) {
      return
    }

    event.preventDefault()

    const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches
    catalog.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })

    const hashChanged = window.location.hash !== `#${CATALOG_ID}`
    const updateHistory = hashChanged
      ? window.history.pushState
      : window.history.replaceState
    updateHistory.call(window.history, null, '', CATALOG_HREF)

    document.getElementById(CATALOG_TITLE_ID)?.focus({ preventScroll: true })
  }

  return (
    <Link {...anchorProps} href={CATALOG_HREF} onClick={handleClick}>
      {children}
    </Link>
  )
}

export default CatalogLink
