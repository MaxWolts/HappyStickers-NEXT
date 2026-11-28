import Image from 'next/image'
import Link from 'next/link'
import AddToCartButton from '@components/AddToCartButton/AddToCartButton'
import Tilt from '@components/motion/Tilt'
import { formatPrice } from '@lib/formatPrice'
import styles from './styles.module.css'

type ItemProps = {
  item: TItem
  imageSizes: string
  className?: string
}

const Item = ({ item, imageSizes, className }: ItemProps) => {
  const detailHref = `/item/${item.id}`
  const cardClassName = className ? `${styles.card} ${className}` : styles.card

  return (
    <article className={cardClassName} data-fly-scope>
      <Tilt className={styles.sticker}>
        <Link
          href={detailHref}
          className={styles.stickerLink}
          tabIndex={-1}
          aria-hidden="true"
        >
          <Image
            src={item.image}
            alt=""
            fill
            sizes={imageSizes}
            className={styles.image}
            data-fly-source
          />
        </Link>
      </Tilt>
      <div className={styles.details}>
        <h3 className={styles.name}>
          <Link href={detailHref} className={styles.detailLink}>
            {item.name}
            <svg
              className={styles.arrow}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="square"
              strokeLinejoin="miter"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </Link>
        </h3>
        <p className={styles.price}>{formatPrice(item.price)}</p>
      </div>
      <AddToCartButton item={item} className={styles.addButton} />
    </article>
  )
}

export default Item
