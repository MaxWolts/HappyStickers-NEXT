import type { ComponentProps } from 'react'
import Link from 'next/link'
import CatalogLink from '@components/CatalogLink/CatalogLink'
import styles from './styles.module.css'

type SkewLinkProps = ComponentProps<typeof Link>

type SkewCatalogLinkProps = ComponentProps<typeof CatalogLink>

const toSkewClassName = (className?: string) =>
  className ? `${styles.button} ${className}` : styles.button

export const SkewLink = ({
  className,
  children,
  ...linkProps
}: SkewLinkProps) => (
  <Link {...linkProps} className={toSkewClassName(className)}>
    <span className={styles.label}>{children}</span>
  </Link>
)

export const SkewCatalogLink = ({
  className,
  children,
  ...linkProps
}: SkewCatalogLinkProps) => (
  <CatalogLink {...linkProps} className={toSkewClassName(className)}>
    <span className={styles.label}>{children}</span>
  </CatalogLink>
)

export const SkewButton = ({
  className,
  children,
  type = 'button',
  ...buttonProps
}: ComponentProps<'button'>) => (
  <button {...buttonProps} type={type} className={toSkewClassName(className)}>
    <span className={styles.label}>{children}</span>
  </button>
)
