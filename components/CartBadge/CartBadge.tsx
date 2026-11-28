import styles from './styles.module.css'

type CartBadgeVariant = 'header' | 'menu'

type CartBadgeProps = {
  count: number
  variant: CartBadgeVariant
}

const MAX_VISIBLE_COUNT = 99
const WIDE_COUNT = 10

const variantStyles = {
  header: {
    star: styles.headerStar,
    wide: styles.headerWide,
  },
  menu: {
    star: styles.menuStar,
    wide: styles.menuWide,
  },
}

const CartBadge = ({ count, variant }: CartBadgeProps) => {
  if (count < 1) return null

  const variantStyle = variantStyles[variant]
  const className =
    count >= WIDE_COUNT
      ? `${variantStyle.star} ${variantStyle.wide}`
      : variantStyle.star
  const visibleCount =
    count > MAX_VISIBLE_COUNT ? `${MAX_VISIBLE_COUNT}+` : count

  return (
    <span className={className} aria-hidden="true" data-cart-badge>
      {visibleCount}
    </span>
  )
}

export default CartBadge
