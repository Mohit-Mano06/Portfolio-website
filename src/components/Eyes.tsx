import { useEffect, useRef } from 'react'
import '../styles/eyes.css'

/** A pair of eyes peeking into the room, watching the cursor. */
export default function Eyes() {
  const eyes = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const look = (event: PointerEvent) => {
      for (const eye of eyes.current?.children ?? []) {
        const box = eye.getBoundingClientRect()
        const x = event.clientX - (box.left + box.width / 2)
        const y = event.clientY - (box.top + box.height / 2)
        // The pupil stays inside the eye, and moves less when the cursor is close.
        const reach = Math.min(Math.hypot(x, y) / 6, box.width * 0.22)
        const angle = Math.atan2(y, x)
        const pupil = eye.firstElementChild as HTMLElement
        pupil.style.translate = `${Math.cos(angle) * reach}px ${Math.sin(angle) * reach}px`
      }
    }
    window.addEventListener('pointermove', look)
    window.addEventListener('pointerdown', look)
    return () => {
      window.removeEventListener('pointermove', look)
      window.removeEventListener('pointerdown', look)
    }
  }, [])

  return (
    <div ref={eyes} className="eyes" aria-hidden="true">
      {[0, 1].map((i) => (
        <span key={i} className="eye">
          <span className="pupil" />
        </span>
      ))}
    </div>
  )
}
