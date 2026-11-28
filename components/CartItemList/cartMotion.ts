import { gsap, Flip, motionAllowedQuery } from '@lib/gsap'

export const isMotionAllowed = () =>
  window.matchMedia(motionAllowedQuery).matches

const dropLetters = (timeline: gsap.core.Timeline) =>
  timeline.from('[data-cutout-letter]', {
    y: -40,
    autoAlpha: 0,
    duration: 0.6,
    ease: 'back.out(1.6)',
    stagger: 0.03,
  })

export const playStickerSheetEntrance = () => {
  const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } })

  dropLetters(timeline)
    .from('[data-cart-sheet]', { y: 60, autoAlpha: 0, duration: 0.7 }, 0.1)
    .from(
      '[data-cart-sticker]',
      {
        scale: 1.2,
        autoAlpha: 0,
        duration: 0.5,
        ease: 'back.out(1.6)',
        stagger: { each: 0.06, grid: 'auto', from: 'start' },
      },
      0.4,
    )
    .from('[data-cart-bar]', { yPercent: 100, duration: 0.5 }, 0.3)

  return timeline
}

export const playEmptySheetEntrance = () => {
  const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } })

  dropLetters(timeline)
    .from('[data-cart-sheet]', { y: 60, autoAlpha: 0, duration: 0.7 }, 0.1)
    .from(
      '[data-cart-slot]',
      { scale: 0.8, autoAlpha: 0, duration: 0.4, stagger: 0.08 },
      0.4,
    )
    .from('[data-cart-empty]', { autoAlpha: 0, y: 24, duration: 0.6 }, 0.5)

  return timeline
}

export const peelSticker = (sticker: Element, onComplete: () => void) =>
  gsap.to(sticker, {
    rotation: 25,
    y: -60,
    autoAlpha: 0,
    duration: 0.4,
    ease: 'power2.in',
    onComplete,
  })

export const reflowStickers = (
  flipState: Flip.FlipState,
  stickers: HTMLCollection,
) =>
  Flip.from(flipState, {
    targets: stickers,
    duration: 0.5,
    ease: 'power2.inOut',
  })

export const popQuantity = (quantity: Element) =>
  gsap.fromTo(
    quantity,
    { scale: 1.35 },
    { scale: 1, duration: 0.3, ease: 'back.out(3)' },
  )
