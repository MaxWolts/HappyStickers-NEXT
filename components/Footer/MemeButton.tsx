'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import memeOne from '@images/1.jpg'
import memeTwo from '@images/2.jpg'
import styles from './styles.module.css'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'
const BONK_SOUND_URL =
  'https://res.cloudinary.com/max-wolts/video/upload/v1670534752/Bonk_Sound_Effect_x4lkjr.mp3'

const preloadImage = (src: string) => {
  const image = new window.Image()
  image.decoding = 'async'
  image.src = src
}

const MemeButton = () => {
  const [memeState, setMemeState] = useState('false')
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
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return
    preloadMeme()
    timeoutsRef.current.forEach(clearTimeout)
    setMemeState('firts')
    timeoutsRef.current = [
      setTimeout(() => setMemeState('second'), 500),
      setTimeout(() => {
        setMemeState('three')
        playBonk()
      }, 1000),
      setTimeout(() => setMemeState('false'), 1500),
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
      {memeState !== 'false' ? (
        <div className={styles.memeContainer}>
          {memeState === 'firts' ? (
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
