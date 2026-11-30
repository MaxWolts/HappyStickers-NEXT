'use client'

import { useRef, useState } from 'react'
import Backdrop from '@components/Backdrop/Backdrop'
import CheckoutReceipt from '@components/CheckoutReceipt/CheckoutReceipt'
import CutoutLetters from '@components/CutoutLetters/CutoutLetters'
import { createOrder, type Order } from '@lib/createOrder'
import { gsap, useGSAP, motionAllowedQuery, isMotionAllowed } from '@lib/gsap'
import { Flip } from '@lib/gsapFlip'
import { pluralizeDesigns, pluralizeStickers } from '@lib/pluralize'
import { useCart, useCartMutations, type CartItemType } from '@store/Cart'
import CartSticker from './CartSticker'
import CartSummaryBar from './CartSummaryBar'
import CartEmpty from './CartEmpty'
import {
  peelSticker,
  playEmptySheetEntrance,
  playStickerSheetEntrance,
  reflowStickers,
} from './cartMotion'
import styles from './styles.module.css'

const CartItemList = () => {
  const { items, count, subTotal } = useCart()
  const { removeFromCart, clearCart } = useCartMutations()
  const [order, setOrder] = useState<Order | null>(null)
  const containerRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const flipStateRef = useRef<Flip.FlipState | null>(null)
  const removingIdsRef = useRef(new Set<TItemId>())

  const isEmpty = items.length === 0

  useGSAP(
    () => {
      const motionMedia = gsap.matchMedia()

      motionMedia.add(motionAllowedQuery, () => {
        if (isEmpty) {
          playEmptySheetEntrance()
        } else {
          playStickerSheetEntrance()
        }
      })

      return () => motionMedia.revert()
    },
    { scope: containerRef, dependencies: [isEmpty], revertOnUpdate: true },
  )

  useGSAP(
    () => {
      const flipState = flipStateRef.current
      const list = listRef.current
      if (!flipState || !list) return

      flipStateRef.current = null
      reflowStickers(flipState, list.children)
    },
    { scope: containerRef, dependencies: [items.length] },
  )

  const { contextSafe } = useGSAP({ scope: containerRef })

  const peelAndRemove = (cartItem: CartItemType, sticker: HTMLLIElement) => {
    removingIdsRef.current.add(cartItem.id)
    peelSticker(sticker, () => {
      removingIdsRef.current.delete(cartItem.id)
      if (listRef.current) {
        flipStateRef.current = Flip.getState(listRef.current.children)
      }
      removeFromCart(cartItem)
    })
  }

  const removeSticker = (cartItem: CartItemType, sticker: HTMLLIElement) => {
    if (removingIdsRef.current.has(cartItem.id)) return

    headingRef.current?.focus()

    if (!isMotionAllowed()) {
      removeFromCart(cartItem)
      return
    }

    contextSafe(peelAndRemove)(cartItem, sticker)
  }

  const checkout = () => {
    setOrder(createOrder(items))
    clearCart()
  }

  const closeReceipt = () => setOrder(null)

  return (
    <section ref={containerRef} className={styles.cart}>
      <Backdrop variant="cart" layers={['panel', 'halftone']} />

      <div className={styles.content}>
        <header className={styles.header}>
          <h1 ref={headingRef} className={styles.title} tabIndex={-1}>
            <CutoutLetters text="Carrito" />
          </h1>
          {isEmpty ? null : (
            <p className={styles.meta}>
              {pluralizeDesigns(items.length)} · {pluralizeStickers(count)}
            </p>
          )}
        </header>

        {isEmpty ? (
          <CartEmpty />
        ) : (
          <div className={styles.sheet} data-cart-sheet>
            <p className={styles.sheetLabel} aria-hidden="true">
              Hoja nº 1 · despega por la línea
            </p>
            <ul
              ref={listRef}
              className={styles.grid}
              aria-label="Stickers en el carrito"
            >
              {items.map((cartItem) => (
                <CartSticker
                  key={cartItem.id}
                  cartItem={cartItem}
                  onRemove={removeSticker}
                />
              ))}
            </ul>
          </div>
        )}
      </div>

      {isEmpty ? null : (
        <CartSummaryBar
          subTotal={subTotal}
          count={count}
          onCheckout={checkout}
        />
      )}

      {order ? (
        <CheckoutReceipt
          order={order}
          onClose={closeReceipt}
          returnFocusRef={headingRef}
        />
      ) : null}
    </section>
  )
}

export default CartItemList
