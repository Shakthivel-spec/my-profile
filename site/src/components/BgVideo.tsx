import { useEffect, useRef } from 'react'
import { PROFILE } from '../data/profile'

/** Muted looping cover video. Falls back to the local hero.mp4 if the remote file cannot load. */
export default function BgVideo({ flip = false, className = '' }: { flip?: boolean; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    video.src = PROFILE.heroVideo
    const fallback = () => {
      if (!video.src.endsWith('hero.mp4')) video.src = './hero.mp4'
    }
    video.addEventListener('error', fallback)
    video.play().catch(() => {})
    return () => video.removeEventListener('error', fallback)
  }, [])

  return (
    <video
      ref={ref}
      className={`pointer-events-none absolute left-1/2 top-1/2 min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 object-cover ${flip ? 'scale-y-[-1]' : ''} ${className}`}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
    />
  )
}
