'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { reducedMotionQuery } from '@lib/gsap'

export const CATALOG_ID = 'catalogo'
export const CATALOG_TITLE_ID = 'catalogo-title'
export const CATALOG_HREF = `/#${CATALOG_ID}`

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

    const reducedMotion = window.matchMedia(reducedMotionQuery).matches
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
