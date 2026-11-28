import Link from 'next/link'
import skewButtonStyles from '@components/SkewButton/styles.module.css'
import { formatPrice } from '@lib/formatPrice'
import styles from './styles.module.css'

type CartSummaryBarProps = {
  subTotal: number
  count: number
}

const CartSummaryBar = ({ subTotal, count }: CartSummaryBarProps) => {
  const stickersLabel = count === 1 ? 'sticker' : 'stickers'

  return (
    <div className={styles.bar} data-cart-bar>
      <div className={styles.barInner}>
        <div className={styles.summary}>
          <div className={styles.totals} role="status">
            <p className={styles.totalLabel}>Total</p>
            <p className={styles.totalValue}>{formatPrice(subTotal)}</p>
            <p className={styles.count}>
              {count} {stickersLabel}
            </p>
          </div>
          <p className={styles.shipping}>Envío: se calcula al pagar</p>
        </div>
        <Link
          href="/#catalogo"
          className={`${skewButtonStyles.button} ${styles.barAction}`}
        >
          <span className={skewButtonStyles.label}>Seguir comprando</span>
        </Link>
      </div>
    </div>
  )
}

export default CartSummaryBar
