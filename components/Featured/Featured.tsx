import Backdrop from '@components/Backdrop/Backdrop'
import Item from '@components/Item/Item'
import { SkewCatalogLink } from '@components/SkewButton/SkewButton'
import styles from './styles.module.css'

const FEATURED_IMAGE_SIZES =
  '(min-width: 960px) 20vw, (min-width: 720px) 30vw, 28rem'

type FeaturedProps = {
  items: TItem[]
}

const Featured = ({ items }: FeaturedProps) => {
  return (
    <section className={styles.featured} aria-labelledby="featured-title">
      <Backdrop variant="featured" layers={['panel', 'halftone', 'slash']} />
      <div className={styles.heading}>
        <h2 id="featured-title" className={styles.title}>
          Destacados
        </h2>
        <p className={styles.lead}>
          Los primeros del catálogo, listos para pegar.
        </p>
        <SkewCatalogLink className={styles.action}>
          Ver catálogo
        </SkewCatalogLink>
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
