import { useEffect, useState } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion.js'
import { Logo } from './Header.jsx'

const bootLines = [
  'initializing neural core ...',
  'loading model weights ...',
  'mounting portfolio modules ...',
  'connection established.',
]

const MINIMUM_VISIBLE = 1600
const HARD_CAP = 4000
const FADE_DURATION = 600

export default function Loader({ onFinish }) {
  const reducedMotion = useReducedMotion()
  const [visibleLines, setVisibleLines] = useState(0)
  const [leaving, setLeaving] = useState(false)

  // Keep the page from scrolling behind the overlay while it is up.
  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [])

  useEffect(() => {
    if (reducedMotion) {
      onFinish()
      return
    }

    const timers = bootLines.map((_, index) =>
      setTimeout(() => setVisibleLines(index + 1), 250 + index * 300),
    )

    return () => timers.forEach(clearTimeout)
  }, [reducedMotion, onFinish])

  useEffect(() => {
    if (reducedMotion) return

    let cancelled = false

    const minimumWait = new Promise((resolve) => setTimeout(resolve, MINIMUM_VISIBLE))
    const pageLoaded =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise((resolve) => window.addEventListener('load', resolve, { once: true }))
    // Never trap the visitor behind a stalled font or image.
    const hardCap = new Promise((resolve) => setTimeout(resolve, HARD_CAP))

    Promise.race([Promise.all([minimumWait, pageLoaded]), hardCap]).then(() => {
      if (cancelled) return
      setLeaving(true)
      setTimeout(() => {
        if (!cancelled) onFinish()
      }, FADE_DURATION)
    })

    return () => {
      cancelled = true
    }
  }, [reducedMotion, onFinish])

  if (reducedMotion) return null

  return (
    <div
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center gap-6 bg-base transition-opacity duration-[600ms] ease-out ${
        leaving ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="grid-overlay pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative flex flex-col items-center gap-5">
        <span className="animate-pulse-glow font-mono text-6xl text-accent">λ</span>

        <Logo />

        <div className="h-0.5 w-56 overflow-hidden rounded-full bg-white/10">
          <div className="animate-loadbar h-full w-0 rounded-full bg-gradient-to-r from-primary to-accent" />
        </div>

        <div className="h-20 w-72 font-mono text-[0.72rem] text-ink-muted">
          {bootLines.slice(0, visibleLines).map((line, index) => (
            <div key={line}>
              <span className="mr-2 text-accent">›</span>
              {line}
              {index === visibleLines - 1 && (
                <span className="ml-1 inline-block h-3 w-1.5 animate-blink bg-accent align-middle" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
