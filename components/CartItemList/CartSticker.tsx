'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { formatPrice } from '@lib/formatPrice'
import {
  useCartMutations,
  MIN_CART_QUANTITY,
  MAX_CART_QUANTITY,
  type CartItemType,
} from '@store/Cart'
import QuantityStepper from '@components/QuantityStepper/QuantityStepper'
import TrashIcon from '@components/Icons/TrashIcon'
import styles from './styles.module.css'

type CartStickerProps = {
  cartItem: CartItemType
  onRemove: (cartItem: CartItemType, sticker: HTMLLIElement) => void
}

const CartSticker = ({ cartItem, onRemove }: CartStickerProps) => {
  const stickerRef = useRef<HTMLLIElement>(null)
  const { setQuantity } = useCartMutations()

  const decreaseQuantity = () => setQuantity(cartItem.id, cartItem.quantity - 1)

  const increaseQuantity = () => setQuantity(cartItem.id, cartItem.quantity + 1)

  const removeSticker = () => {
    if (!stickerRef.current) return
    onRemove(cartItem, stickerRef.current)
  }

  return (
    <li ref={stickerRef} className={styles.sticker} data-cart-sticker>
      <div className={styles.cutArea}>
        <div className={styles.cut}>
          <Image
            className={styles.image}
            src={cartItem.image}
            alt=""
            width={150}
            height={150}
          />
        </div>
        <button
          type="button"
          className={styles.remove}
          onClick={removeSticker}
          aria-label={`Quitar ${cartItem.name} del carrito`}
        >
          <TrashIcon className={styles.icon} />
        </button>
      </div>
      <p className={styles.name}>{cartItem.name}</p>
      <QuantityStepper
        value={cartItem.quantity}
        min={MIN_CART_QUANTITY}
        max={MAX_CART_QUANTITY}
        onDecrement={decreaseQuantity}
        onIncrement={increaseQuantity}
        decrementLabel={`Quitar uno de ${cartItem.name}`}
        incrementLabel={`Añadir uno de ${cartItem.name}`}
        outputId={`cart-quantity-${cartItem.id}`}
        label={`Cantidad de ${cartItem.name}`}
        variant="chip"
        popOnChange
      />
      <p className={styles.linePrice}>
        {formatPrice(cartItem.price * cartItem.quantity)}
      </p>
    </li>
  )
}

export default CartSticker
