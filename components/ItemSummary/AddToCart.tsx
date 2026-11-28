'use client'

import { useState, type MouseEvent } from 'react'
import {
  useCartMutations,
  MIN_CART_QUANTITY,
  MAX_CART_QUANTITY,
} from '@store/Cart'
import QuantityStepper from '@components/QuantityStepper/QuantityStepper'
import skewButtonStyles from '@components/SkewButton/styles.module.css'
import AddButtonLabel from '@components/AddToCartButton/AddButtonLabel'
import { useAddToCartFeedback } from '@components/AddToCartButton/useAddToCartFeedback'
import styles from './styles.module.css'

type AddToCartProps = {
  item: TItem
}

const AddToCart = ({ item }: AddToCartProps) => {
  const [quantity, setQuantity] = useState(MIN_CART_QUANTITY)
  const { addToCart } = useCartMutations()
  const { isAdded, showAdded } = useAddToCartFeedback()

  const handleAdd = (event: MouseEvent<HTMLButtonElement>) => {
    addToCart(item, quantity)
    showAdded(event.currentTarget)
  }

  const decreaseQuantity = () => setQuantity(quantity - 1)
  const increaseQuantity = () => setQuantity(quantity + 1)

  return (
    <div className={styles.purchase} data-entrance-fade data-sticky-purchase>
      <QuantityStepper
        value={quantity}
        min={MIN_CART_QUANTITY}
        max={MAX_CART_QUANTITY}
        onDecrement={decreaseQuantity}
        onIncrement={increaseQuantity}
        decrementLabel="Quitar uno"
        incrementLabel="Añadir uno"
        outputId="item-quantity"
        label="Cantidad"
      />
      <button
        type="button"
        className={`${skewButtonStyles.button} ${styles.add}`}
        onClick={handleAdd}
        aria-label={`Añadir ${item.name} al carrito`}
        data-added={isAdded}
      >
        <AddButtonLabel isAdded={isAdded} />
      </button>
      <div className={styles.feedback} aria-live="polite">
        {isAdded ? <p className="visually-hidden">Añadido</p> : null}
      </div>
    </div>
  )
}

export default AddToCart
