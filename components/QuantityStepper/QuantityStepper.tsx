'use client'

import { useRef } from 'react'
import { gsap, useGSAP, isMotionAllowed } from '@lib/gsap'
import MinusIcon from '@components/Icons/MinusIcon'
import PlusIcon from '@components/Icons/PlusIcon'
import styles from './styles.module.css'

type QuantityStepperVariant = 'detail' | 'chip'

type QuantityStepperProps = {
  value: number
  min: number
  max: number
  onDecrement: () => void
  onIncrement: () => void
  decrementLabel: string
  incrementLabel: string
  outputId: string
  label: string
  variant?: QuantityStepperVariant
  popOnChange?: boolean
}

const variantStyles = {
  detail: {
    root: styles.detail,
    button: styles.detailButton,
    value: styles.detailValue,
    iconStroke: 2.2,
  },
  chip: {
    root: styles.chip,
    button: styles.chipButton,
    value: styles.chipValue,
    iconStroke: 2.4,
  },
}

const popValue = (value: Element) =>
  gsap.fromTo(
    value,
    { scale: 1.35 },
    { scale: 1, duration: 0.3, ease: 'back.out(3)' },
  )

const QuantityStepper = ({
  value,
  min,
  max,
  onDecrement,
  onIncrement,
  decrementLabel,
  incrementLabel,
  outputId,
  label,
  variant = 'detail',
  popOnChange = false,
}: QuantityStepperProps) => {
  const rootRef = useRef<HTMLDivElement>(null)
  const outputRef = useRef<HTMLOutputElement>(null)
  const { contextSafe } = useGSAP({ scope: rootRef })

  const variantStyle = variantStyles[variant]
  const isAtMin = value <= min
  const isAtMax = value >= max

  const animateValue = () => {
    if (!popOnChange || !outputRef.current || !isMotionAllowed()) return
    popValue(outputRef.current)
  }

  const handleDecrement = () => {
    if (isAtMin) return
    onDecrement()
    contextSafe(animateValue)()
  }

  const handleIncrement = () => {
    if (isAtMax) return
    onIncrement()
    contextSafe(animateValue)()
  }

  return (
    <div ref={rootRef} className={variantStyle.root}>
      <button
        type="button"
        className={variantStyle.button}
        onClick={handleDecrement}
        aria-label={decrementLabel}
        aria-disabled={isAtMin}
      >
        <MinusIcon
          className={styles.icon}
          strokeWidth={variantStyle.iconStroke}
        />
      </button>
      <label htmlFor={outputId} className="visually-hidden">
        {label}
      </label>
      <output id={outputId} ref={outputRef} className={variantStyle.value}>
        {variant === 'chip' ? <span aria-hidden="true">×</span> : null}
        {value}
      </output>
      <button
        type="button"
        className={variantStyle.button}
        onClick={handleIncrement}
        aria-label={incrementLabel}
        aria-disabled={isAtMax}
      >
        <PlusIcon
          className={styles.icon}
          strokeWidth={variantStyle.iconStroke}
        />
      </button>
    </div>
  )
}

export default QuantityStepper
