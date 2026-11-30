import CatalogLink from '@components/CatalogLink/CatalogLink'
import { formatPrice } from '@lib/formatPrice'
import { pluralizeStickers } from '@lib/pluralize'
import CheckoutButton from './CheckoutButton'
import styles from './styles.module.css'

type CartSummaryBarProps = {
  subTotal: number
  count: number
  onCheckout: () => void
}

const CartSummaryBar = ({
  subTotal,
  count,
  onCheckout,
}: CartSummaryBarProps) => (
  <div className={styles.bar} data-cart-bar>
    <div className={styles.barInner}>
      <div className={styles.summary}>
        <div className={styles.totals} role="status">
          <p className={styles.totalLabel}>Total</p>
          <p className={styles.totalValue}>{formatPrice(subTotal)}</p>
          <p className={styles.count}>{pluralizeStickers(count)}</p>
        </div>
        <p className={styles.shipping}>Envío: se calcula al pagar</p>
      </div>
      <CatalogLink className={styles.continueLink}>
        Seguir comprando
      </CatalogLink>
      <CheckoutButton onCheckout={onCheckout} />
    </div>
  </div>
)

export default CartSummaryBar
