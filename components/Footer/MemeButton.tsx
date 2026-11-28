'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import memeOne from '@images/1.jpg'
import memeTwo from '@images/2.jpg'
import { reducedMotionQuery } from '@lib/gsap'
import styles from './styles.module.css'

type MemeState = 'idle' | 'first' | 'second' | 'third'

const SECOND_FRAME_DELAY_MS = 500
const BONK_DELAY_MS = 1000
const HIDE_DELAY_MS = 1500
const BONK_SOUND_URL =
  'https://res.cloudinary.com/max-wolts/video/upload/v1670534752/Bonk_Sound_Effect_x4lkjr.mp3'

const preloadImage = (src: string) => {
  const image = new window.Image()
  image.decoding = 'async'
  image.src = src
}

const MemeButton = () => {
  const [memeState, setMemeState] = useState<MemeState>('idle')
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([])
  const preloadedRef = useRef(false)

  useEffect(() => {
    const timeouts = timeoutsRef
    return () => {
      timeouts.current.forEach(clearTimeout)
    }
  }, [])

  const preloadMeme = () => {
    if (preloadedRef.current) return
    preloadedRef.current = true
    preloadImage(memeOne.src)
    preloadImage(memeTwo.src)
    const audio = new Audio(BONK_SOUND_URL)
    audio.preload = 'auto'
    audio.load()
    audioRef.current = audio
  }

  const playBonk = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = 0
    audio.play().catch(() => undefined)
  }

  const activateMeme = () => {
    if (window.matchMedia(reducedMotionQuery).matches) return
    preloadMeme()
    timeoutsRef.current.forEach(clearTimeout)
    setMemeState('first')
    timeoutsRef.current = [
      setTimeout(() => setMemeState('second'), SECOND_FRAME_DELAY_MS),
      setTimeout(() => {
        setMemeState('third')
        playBonk()
      }, BONK_DELAY_MS),
      setTimeout(() => setMemeState('idle'), HIDE_DELAY_MS),
    ]
  }

  return (
    <>
      <button
        type="button"
        className={styles.meme}
        onClick={activateMeme}
        onPointerEnter={preloadMeme}
        onFocus={preloadMeme}
        onTouchStart={preloadMeme}
      >
        <span className={styles.memeLabel}>
          <svg
            className={styles.memeIcon}
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M12 2 23 21H1Z" fill="currentColor" />
            <path
              d="M12 9v5"
              stroke="var(--color-bg)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="12" cy="17.4" r="1.4" fill="var(--color-bg)" />
          </svg>
          No tocar
        </span>
      </button>
      {memeState !== 'idle' ? (
        <div className={styles.memeContainer}>
          {memeState === 'first' ? (
            <Image
              className={styles.memeImage}
              src={memeOne}
              alt="Meme bonk"
              unoptimized
            />
          ) : (
            <Image
              className={styles.memeImage}
              src={memeTwo}
              alt="Meme bonk"
              unoptimized
            />
          )}
        </div>
      ) : null}
    </>
  )
}

export default MemeButton
