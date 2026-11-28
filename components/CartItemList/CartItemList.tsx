'use client'

import { useRef } from 'react'
import CutoutLetters from '@components/CutoutLetters/CutoutLetters'
import { gsap, useGSAP, Flip, motionAllowedQuery } from '@lib/gsap'
import { useCart, useCartMutations, type CartItemType } from '@store/Cart'
import CartSticker from './CartSticker'
import CartSummaryBar from './CartSummaryBar'
import CartEmpty from './CartEmpty'
import {
  isMotionAllowed,
  peelSticker,
  playEmptySheetEntrance,
  playStickerSheetEntrance,
  reflowStickers,
} from './cartMotion'
import styles from './styles.module.css'

const CartItemList = () => {
  const { items, count, subTotal } = useCart()
  const { removeFromCart } = useCartMutations()
  const containerRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const flipStateRef = useRef<Flip.FlipState | null>(null)
  const removingIdsRef = useRef(new Set<TItemId>())

  const isEmpty = items.length === 0
  const designsLabel = items.length === 1 ? 'diseño' : 'diseños'
  const stickersLabel = count === 1 ? 'sticker' : 'stickers'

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

  return (
    <section ref={containerRef} className={styles.cart}>
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.panel} />
        <div className={styles.halftone} />
      </div>

      <div className={styles.content}>
        <header className={styles.header}>
          <h1 ref={headingRef} className={styles.title} tabIndex={-1}>
            <CutoutLetters text="Carrito" />
          </h1>
          {isEmpty ? null : (
            <p className={styles.meta}>
              {items.length} {designsLabel} · {count} {stickersLabel}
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

      {isEmpty ? null : <CartSummaryBar subTotal={subTotal} count={count} />}
    </section>
  )
}

export default CartItemList
