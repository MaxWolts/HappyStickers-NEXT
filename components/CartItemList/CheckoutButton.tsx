'use client'

import { useEffect, useRef, useState } from 'react'
import { SkewButton } from '@components/SkewButton/SkewButton'
import styles from './styles.module.css'

const PROCESSING_DELAY_MS = 600

type CheckoutButtonProps = {
  onCheckout: () => void
}

const ProcessingIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.4}
    strokeLinecap="round"
    className={styles.spinner}
    aria-hidden="true"
  >
    <path d="M12 3a9 9 0 1 1-9 9" />
  </svg>
)

const CheckoutButton = ({ onCheckout }: CheckoutButtonProps) => {
  const [isProcessing, setIsProcessing] = useState(false)
  const timeoutRef = useRef<number | null>(null)
  const onCheckoutRef = useRef(onCheckout)

  useEffect(() => {
    onCheckoutRef.current = onCheckout
  })

  useEffect(
    () => () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current)
      }
    },
    [],
  )

  const finishCheckout = () => {
    timeoutRef.current = null
    onCheckoutRef.current()
  }

  const startCheckout = () => {
    if (timeoutRef.current !== null) return

    setIsProcessing(true)
    timeoutRef.current = window.setTimeout(finishCheckout, PROCESSING_DELAY_MS)
  }

  return (
    <SkewButton
      className={styles.checkout}
      onClick={startCheckout}
      aria-busy={isProcessing}
    >
      {isProcessing ? (
        <span className={styles.processing}>
          <ProcessingIcon />
          Procesando…
        </span>
      ) : (
        'Finalizar compra'
      )}
    </SkewButton>
  )
}

export default CheckoutButton
