import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

export const motionAllowedQuery = '(prefers-reduced-motion: no-preference)'
export const reducedMotionQuery = '(prefers-reduced-motion: reduce)'
export const finePointerQuery = '(hover: hover) and (pointer: fine)'
export const motionAndFinePointerQuery = `${motionAllowedQuery} and ${finePointerQuery}`

export const isMotionAllowed = () =>
  window.matchMedia(motionAllowedQuery).matches

export { gsap, useGSAP }
