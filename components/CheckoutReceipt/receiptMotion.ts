import { gsap } from '@lib/gsap'

const HIDDEN_PRINT = 'inset(0% 0% 100% 0%)'
const VISIBLE_PRINT = 'inset(0% 0% 0% 0%)'

export const playReceiptPrint = () => {
  const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } })

  timeline
    .from('[data-receipt-scrim]', { autoAlpha: 0, duration: 0.25 })
    .from(
      '[data-receipt-slot]',
      { scaleX: 0.6, autoAlpha: 0, duration: 0.3 },
      0.05,
    )
    .fromTo(
      '[data-receipt-print]',
      { clipPath: HIDDEN_PRINT },
      {
        clipPath: VISIBLE_PRINT,
        duration: 0.7,
        ease: 'steps(14)',
        clearProps: 'clipPath',
      },
      0.2,
    )
    .from('[data-receipt-print]', { y: -40, duration: 0.7 }, 0.2)
    .from(
      '[data-receipt-stamp]',
      {
        scale: 2.4,
        rotation: 8,
        autoAlpha: 0,
        duration: 0.45,
        ease: 'back.out(2)',
      },
      0.85,
    )
    .to(
      '[data-receipt-print]',
      { keyframes: { x: [0, -3, 3, -3, 3, 0] }, duration: 0.25, ease: 'none' },
      1.1,
    )
    .from(
      '[data-receipt-line]',
      { opacity: 0, x: -12, duration: 0.3, stagger: 0.06 },
      1.15,
    )
    .from('[data-receipt-actions]', { opacity: 0, y: 12, duration: 0.3 }, '>')

  return timeline
}

export const dismissReceipt = (onComplete: () => void) =>
  gsap
    .timeline({ defaults: { duration: 0.2, overwrite: 'auto' }, onComplete })
    .to('[data-receipt-print]', { autoAlpha: 0, y: -24, ease: 'power2.in' })
    .to('[data-receipt-slot], [data-receipt-scrim]', { autoAlpha: 0 }, 0)
