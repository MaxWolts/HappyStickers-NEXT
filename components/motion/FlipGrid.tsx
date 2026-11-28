'use client'

import { useState } from 'react'
import { gsap, useGSAP, isMotionAllowed } from '@lib/gsap'
import { Flip } from '@lib/gsapFlip'

type FlipGridProps = {
  children: React.ReactNode
  layoutKey: string
  className?: string
}

type LayoutSnapshot = {
  layoutKey: string
  flipState: Flip.FlipState | null
}

const fadeInEnteringItems = (enteringElements: Element[]) =>
  gsap.fromTo(
    enteringElements,
    { autoAlpha: 0, scale: 0.9 },
    {
      autoAlpha: 1,
      scale: 1,
      duration: 0.4,
      ease: 'power2.out',
      clearProps: 'opacity,visibility',
    },
  )

const FlipGrid = ({ children, layoutKey, className }: FlipGridProps) => {
  const [gridElement, setGridElement] = useState<HTMLDivElement | null>(null)
  const [snapshot, setSnapshot] = useState<LayoutSnapshot>({
    layoutKey,
    flipState: null,
  })

  if (snapshot.layoutKey !== layoutKey) {
    const previousFlipState = gridElement
      ? Flip.getState(gridElement.children)
      : null
    setSnapshot({ layoutKey, flipState: previousFlipState })
  }

  useGSAP(
    () => {
      if (!gridElement || !snapshot.flipState || !isMotionAllowed()) {
        return
      }

      Flip.from(snapshot.flipState, {
        targets: gridElement.children,
        duration: 0.5,
        ease: 'power2.inOut',
        scale: true,
        onEnter: fadeInEnteringItems,
      })
    },
    {
      scope: gridElement,
      dependencies: [snapshot, gridElement],
    },
  )

  return (
    <div ref={setGridElement} className={className}>
      {children}
    </div>
  )
}

export default FlipGrid
