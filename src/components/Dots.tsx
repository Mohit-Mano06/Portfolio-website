import { useEffect, useRef } from 'react'

const GAP = 26
const RADIUS = 1.4
const REACH = 130 // how close the cursor must be to move a dot
const PUSH = 34 // how far a dot under the cursor is shoved
const WAVE_SPEED = 0.6 // ripple growth, in pixels per millisecond
const WAVE_LIFE = 900 // how long a ripple lasts, in milliseconds
const WAVE_WIDTH = 45

type Dot = { x: number; y: number; dx: number; dy: number; vx: number; vy: number }

/** Polka dots behind the page that part around a cursor or finger, and ripple on a tap. */
export default function Dots({ palette }: { palette: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const style = getComputedStyle(document.documentElement)
    const rest = style.getPropertyValue('--dot')
    const lit = style.getPropertyValue('--cyan')
    const cursor = { x: -999, y: -999 }
    let dots: Dot[] = []
    let waves: { x: number; y: number; start: number }[] = []
    let frame = 0

    const draw = () => {
      frame = 0
      let moving = false
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      const now = performance.now()
      waves = waves.filter((wave) => now - wave.start < WAVE_LIFE)

      for (const dot of dots) {
        const x = dot.x - cursor.x
        const y = dot.y - cursor.y
        const distance = Math.hypot(x, y) || 1
        const near = Math.max(0, 1 - distance / REACH)
        // Each dot is pulled toward a spot pushed away from the cursor.
        let goalX = (x / distance) * near * PUSH
        let goalY = (y / distance) * near * PUSH
        let glow = near

        // A ripple shoves the dots its ring is passing, fading as it grows.
        for (const wave of waves) {
          const wx = dot.x - wave.x
          const wy = dot.y - wave.y
          const from = Math.hypot(wx, wy) || 1
          const age = now - wave.start
          const hit = Math.max(0, 1 - Math.abs(from - age * WAVE_SPEED) / WAVE_WIDTH) * (1 - age / WAVE_LIFE)
          goalX += (wx / from) * hit * PUSH
          goalY += (wy / from) * hit * PUSH
          glow = Math.max(glow, hit)
        }
        dot.vx = (dot.vx + (goalX - dot.dx) * 0.09) * 0.8
        dot.vy = (dot.vy + (goalY - dot.dy) * 0.09) * 0.8
        dot.dx += dot.vx
        dot.dy += dot.vy
        if (Math.abs(dot.vx) + Math.abs(dot.vy) > 0.02) moving = true

        ctx.fillStyle = glow > 0.05 ? lit : rest
        ctx.beginPath()
        ctx.arc(dot.x + dot.dx, dot.y + dot.dy, RADIUS + glow * 1.6, 0, Math.PI * 2)
        ctx.fill()
      }

      // Stop drawing once everything has settled.
      if (moving || waves.length) frame = requestAnimationFrame(draw)
    }
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    const resize = () => {
      const ratio = window.devicePixelRatio || 1
      canvas.width = window.innerWidth * ratio
      canvas.height = window.innerHeight * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      dots = []
      for (let y = GAP / 2; y < window.innerHeight; y += GAP) {
        for (let x = GAP / 2; x < window.innerWidth; x += GAP) {
          dots.push({ x, y, dx: 0, dy: 0, vx: 0, vy: 0 })
        }
      }
      wake()
    }

    const follow = (x: number, y: number) => {
      if (still) return
      cursor.x = x
      cursor.y = y
      wake()
    }
    // Let the dots settle when the cursor leaves or a finger lifts.
    const release = () => {
      cursor.x = cursor.y = -999
      wake()
    }
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'touch') follow(event.clientX, event.clientY)
    }
    // Pointer events stop once a finger starts scrolling; touch events carry on.
    const touch = (event: TouchEvent) => follow(event.touches[0].clientX, event.touches[0].clientY)
    const ripple = (event: MouseEvent) => {
      // A click from the keyboard has no position to ripple from.
      if (still || event.detail === 0) return
      waves.push({ x: event.clientX, y: event.clientY, start: performance.now() })
      wake()
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move)
    window.addEventListener('click', ripple)
    window.addEventListener('touchstart', touch, { passive: true })
    window.addEventListener('touchmove', touch, { passive: true })
    window.addEventListener('touchend', release)
    window.addEventListener('touchcancel', release)
    document.documentElement.addEventListener('pointerleave', release)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('click', ripple)
      window.removeEventListener('touchstart', touch)
      window.removeEventListener('touchmove', touch)
      window.removeEventListener('touchend', release)
      window.removeEventListener('touchcancel', release)
      document.documentElement.removeEventListener('pointerleave', release)
    }
  }, [palette])

  return <canvas ref={ref} className="dots" aria-hidden="true" />
}
