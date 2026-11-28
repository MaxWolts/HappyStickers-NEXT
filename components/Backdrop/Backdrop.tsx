import styles from './styles.module.css'

type BackdropVariant =
  'featured' | 'item' | 'cart' | 'footer' | 'menu' | 'about' | 'notFound'

type BackdropLayer = 'panel' | 'slash' | 'halftone'

type BackdropSweep = 'entrance' | 'menu'

type BackdropProps = {
  variant: BackdropVariant
  layers: BackdropLayer[]
  sweep?: BackdropSweep
}

const Backdrop = ({ variant, layers, sweep }: BackdropProps) => (
  <div
    className={`${styles.backdrop} ${styles[variant]}`}
    aria-hidden="true"
    data-entrance-sweep={sweep === 'entrance' ? true : undefined}
    data-menu-sweep={sweep === 'menu' ? true : undefined}
  >
    {layers.map((layer) => (
      <span key={layer} className={styles[layer]} />
    ))}
  </div>
)

export default Backdrop
