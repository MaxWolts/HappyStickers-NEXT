import CatalogLink from '@components/CatalogLink/CatalogLink'
import skewButtonStyles from '@components/SkewButton/styles.module.css'
import styles from './styles.module.css'

const SLOT_COUNT = 4

const slots = Array.from({ length: SLOT_COUNT }, (_, index) => index)

const CartEmpty = () => (
  <div className={styles.empty}>
    <div className={`${styles.sheet} ${styles.emptySheet}`} data-cart-sheet>
      <div className={styles.slots} aria-hidden="true">
        {slots.map((slot) => (
          <span key={slot} className={styles.slot} data-cart-slot />
        ))}
      </div>
      <p className={styles.sheetLabel} aria-hidden="true">
        Hoja nº 1 · sin stickers
      </p>
    </div>
    <div className={styles.emptyCopy} data-cart-empty>
      <div role="status">
        <p className={styles.emptyTitle}>Tu hoja está vacía.</p>
        <p className={styles.emptyText}>
          Deberá agregar algunos artículos al carrito antes de poder pagar.
        </p>
      </div>
      <CatalogLink className={skewButtonStyles.button}>
        <span className={skewButtonStyles.label}>Ver catálogo</span>
      </CatalogLink>
    </div>
  </div>
)

export default CartEmpty
