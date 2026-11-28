import type { gsap } from '@lib/gsap'

const CUTOUT_LETTER_SELECTOR = '[data-cutout-letter]'

type DropCutoutLettersOptions = {
  from: gsap.TweenVars
  position?: gsap.Position
}

export const dropCutoutLetters = (
  timeline: gsap.core.Timeline,
  { from, position }: DropCutoutLettersOptions,
) =>
  timeline.from(
    CUTOUT_LETTER_SELECTOR,
    { ease: 'back.out(1.6)', ...from },
    position,
  )
