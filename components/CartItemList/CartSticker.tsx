'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { useGSAP } from '@lib/gsap'
import { formatPrice } from '@lib/formatPrice'
import {
  useCartMutations,
  MIN_CART_QUANTITY,
  MAX_CART_QUANTITY,
  type CartItemType,
} from '@store/Cart'
import { MinusIcon, PlusIcon, TrashIcon } from './CartIcons'
import { isMotionAllowed, popQuantity } from './cartMotion'
import styles from './styles.module.css'

type CartStickerProps = {
  cartItem: CartItemType
  onRemove: (cartItem: CartItemType, sticker: HTMLLIElement) => void
}

const CartSticker = ({ cartItem, onRemove }: CartStickerProps) => {
  const stickerRef = useRef<HTMLLIElement>(null)
  const quantityRef = useRef<HTMLOutputElement>(null)
  const { setQuantity } = useCartMutations()
  const { contextSafe } = useGSAP({ scope: stickerRef })

  const quantityId = `cart-quantity-${cartItem.id}`
  const isAtMin = cartItem.quantity <= MIN_CART_QUANTITY
  const isAtMax = cartItem.quantity >= MAX_CART_QUANTITY

  const animateQuantity = () => {
    if (!quantityRef.current || !isMotionAllowed()) return
    popQuantity(quantityRef.current)
  }

  const decreaseQuantity = () => {
    if (isAtMin) return
    setQuantity(cartItem.id, cartItem.quantity - 1)
    contextSafe(animateQuantity)()
  }

  const increaseQuantity = () => {
    if (isAtMax) return
    setQuantity(cartItem.id, cartItem.quantity + 1)
    contextSafe(animateQuantity)()
  }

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
          <TrashIcon />
        </button>
      </div>
      <p className={styles.name}>{cartItem.name}</p>
      <div className={styles.chips}>
        <button
          type="button"
          className={styles.chip}
          onClick={decreaseQuantity}
          aria-label={`Quitar uno de ${cartItem.name}`}
          aria-disabled={isAtMin}
        >
          <MinusIcon />
        </button>
        <label htmlFor={quantityId} className={styles.visuallyHidden}>
          Cantidad de {cartItem.name}
        </label>
        <output id={quantityId} ref={quantityRef} className={styles.quantity}>
          <span aria-hidden="true">×</span>
          {cartItem.quantity}
        </output>
        <button
          type="button"
          className={styles.chip}
          onClick={increaseQuantity}
          aria-label={`Añadir uno de ${cartItem.name}`}
          aria-disabled={isAtMax}
        >
          <PlusIcon />
        </button>
      </div>
      <p className={styles.linePrice}>
        {formatPrice(cartItem.price * cartItem.quantity)}
      </p>
    </li>
  )
}

export default CartSticker
