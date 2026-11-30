'use client'

import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { SkewCatalogLink } from '@components/SkewButton/SkewButton'
import { formatPrice } from '@lib/formatPrice'
import { gsap, useGSAP, motionAllowedQuery, isMotionAllowed } from '@lib/gsap'
import { pluralizeDesigns, pluralizeStickers } from '@lib/pluralize'
import { trapFocus } from '@lib/trapFocus'
import type { Order } from '@lib/createOrder'
import ReceiptLine from './ReceiptLine'
import { dismissReceipt, playReceiptPrint } from './receiptMotion'
import styles from './styles.module.css'

const RECEIPT_TITLE_ID = 'receipt-title'
const STATUS_DELAY_MS = 150

type CheckoutReceiptProps = {
  order: Order
  onClose: () => void
  returnFocusRef: React.RefObject<HTMLElement | null>
}

const markBackgroundInert = (dialogRoot: HTMLElement) => {
  const backgroundElements = Array.from(document.body.children).filter(
    (element): element is HTMLElement =>
      element instanceof HTMLElement &&
      element !== dialogRoot &&
      !element.inert,
  )

  backgroundElements.forEach((element) => {
    element.inert = true
  })

  return () => {
    backgroundElements.forEach((element) => {
      element.inert = false
    })
  }
}

const printReceipt = () => window.print()

const CloseIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.4}
    strokeLinecap="round"
    className={styles.closeIcon}
    aria-hidden="true"
  >
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)

const CheckoutReceipt = ({
  order,
  onClose,
  returnFocusRef,
}: CheckoutReceiptProps) => {
  const rootRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const statusRef = useRef<HTMLParagraphElement>(null)
  const isClosingRef = useRef(false)

  useEffect(() => {
    const dialogRoot = rootRef.current
    if (dialogRoot === null) return

    const returnFocusTarget = returnFocusRef.current
    const restoreBackground = markBackgroundInert(dialogRoot)
    document.body.classList.add('body-scroll-lock')
    headingRef.current?.focus()

    return () => {
      restoreBackground()
      document.body.classList.remove('body-scroll-lock')
      returnFocusTarget?.focus()
    }
  }, [returnFocusRef])

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      if (statusRef.current === null) return

      statusRef.current.textContent = `Pedido ${order.number} confirmado. Total ${formatPrice(order.total)}.`
    }, STATUS_DELAY_MS)

    return () => window.clearTimeout(timeoutId)
  }, [order])

  const { contextSafe } = useGSAP(
    () => {
      const motionMedia = gsap.matchMedia()

      motionMedia.add(motionAllowedQuery, () => {
        playReceiptPrint()
      })

      return () => motionMedia.revert()
    },
    { scope: rootRef },
  )

  const closeReceipt = () => {
    if (isClosingRef.current) return

    isClosingRef.current = true

    if (!isMotionAllowed()) {
      onClose()
      return
    }

    contextSafe(dismissReceipt)(onClose)
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      closeReceipt()
      return
    }

    if (event.key === 'Tab') {
      trapFocus(event, event.currentTarget)
    }
  }

  return createPortal(
    <div
      ref={rootRef}
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby={RECEIPT_TITLE_ID}
      onKeyDown={handleKeyDown}
      data-receipt-root
    >
      <div className={styles.scrim} aria-hidden="true" data-receipt-scrim />

      <div className={styles.receipt}>
        <span className={styles.slot} aria-hidden="true" data-receipt-slot />

        <div className={styles.print} data-receipt-print>
          <div className={styles.paper}>
            <span className={styles.perforation} aria-hidden="true" />

            <button
              type="button"
              className={styles.close}
              onClick={closeReceipt}
              aria-label="Cerrar recibo"
            >
              <CloseIcon />
            </button>

            <p className={styles.eyebrow}>HappyStickers · recibo</p>
            <h2
              ref={headingRef}
              id={RECEIPT_TITLE_ID}
              className={styles.title}
              tabIndex={-1}
            >
              ¡Pedido confirmado!
            </h2>

            <div className={styles.meta}>
              <p className={styles.stamp} data-receipt-stamp>
                <span className={styles.stampLabel}>Pedido nº</span>
                <span className={styles.stampNumber}>{order.number}</span>
              </p>
              <dl className={styles.date}>
                <dt className={styles.dateLabel}>Fecha</dt>
                <dd>
                  <time dateTime={order.placedAt}>{order.placedAtLabel}</time>
                </dd>
              </dl>
            </div>

            <p className={`${styles.eyebrow} ${styles.summary}`}>
              {pluralizeDesigns(order.lines.length)} ·{' '}
              {pluralizeStickers(order.count)}
            </p>

            <ul className={styles.lines} aria-label="Stickers del pedido">
              {order.lines.map((line) => (
                <ReceiptLine key={line.id} line={line} />
              ))}
            </ul>

            <dl className={styles.totals}>
              <div className={styles.totalRow}>
                <dt>Subtotal</dt>
                <dd>{formatPrice(order.subTotal)}</dd>
              </div>
              <div className={styles.totalRow}>
                <dt>Envío</dt>
                <dd>{order.shipping}</dd>
              </div>
              <div className={`${styles.totalRow} ${styles.grandTotal}`}>
                <dt className={styles.grandTotalLabel}>Total</dt>
                <dd className={styles.grandTotalValue}>
                  {formatPrice(order.total)}
                </dd>
              </div>
            </dl>

            <div className={styles.actions} data-receipt-actions>
              <SkewCatalogLink className={styles.continue} onNavigate={onClose}>
                Seguir comprando
              </SkewCatalogLink>
              <button
                type="button"
                className={styles.printButton}
                onClick={printReceipt}
              >
                Imprimir recibo
              </button>
            </div>
          </div>
        </div>
      </div>

      <p ref={statusRef} className="visually-hidden" role="status" />
    </div>,
    document.body,
  )
}

export default CheckoutReceipt
