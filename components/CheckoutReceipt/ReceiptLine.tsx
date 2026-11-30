import Image from 'next/image'
import { formatPrice } from '@lib/formatPrice'
import type { OrderLine } from '@lib/createOrder'
import styles from './styles.module.css'

type ReceiptLineProps = {
  line: OrderLine
}

const ReceiptLine = ({ line }: ReceiptLineProps) => (
  <li className={styles.line} data-receipt-line>
    <span className={styles.thumb}>
      <Image
        className={styles.thumbImage}
        src={line.image}
        alt=""
        width={44}
        height={44}
      />
    </span>
    <span className={styles.lineInfo}>
      <span className={styles.lineName}>{line.name}</span>
      <span className={styles.lineQuantity}>
        {line.quantity} × {formatPrice(line.unitPrice)}
      </span>
    </span>
    <span className={styles.lineTotal}>{formatPrice(line.lineTotal)}</span>
  </li>
)

export default ReceiptLine
