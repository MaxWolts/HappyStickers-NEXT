import CatalogLink from '@components/CatalogLink/CatalogLink'
import Item from '@components/Item/Item'
import skewButtonStyles from '@components/SkewButton/styles.module.css'
import styles from './styles.module.css'

const FEATURED_IMAGE_SIZES =
  '(min-width: 960px) 20vw, (min-width: 720px) 30vw, 28rem'

type FeaturedProps = {
  items: TItem[]
}

const Featured = ({ items }: FeaturedProps) => {
  return (
    <section className={styles.featured} aria-labelledby="featured-title">
      <div className={styles.backdrop} aria-hidden="true">
        <span className={styles.panel} />
        <span className={styles.halftone} />
        <span className={styles.slash} />
      </div>
      <div className={styles.heading}>
        <h2 id="featured-title" className={styles.title}>
          Destacados
        </h2>
        <p className={styles.lead}>
          Los primeros del catálogo, listos para pegar.
        </p>
        <CatalogLink className={`${skewButtonStyles.button} ${styles.action}`}>
          <span className={skewButtonStyles.label}>Ver catálogo</span>
        </CatalogLink>
      </div>
      <ul className={styles.stack}>
        {items.map((item) => (
          <li key={item.id} className={styles.stackItem}>
            <Item
              item={item}
              imageSizes={FEATURED_IMAGE_SIZES}
              className={styles.card}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Featured
