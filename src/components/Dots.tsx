import { useEffect, useRef } from 'react'

const GAP = 26
const RADIUS = 1.4
const REACH = 130 // how close the cursor must be to move a dot
const PUSH = 34 // how far a dot under the cursor is shoved

type Dot = { x: number; y: number; dx: number; dy: number; vx: number; vy: number }

/** A field of polka dots behind the page that part around the cursor and spring back. */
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
    let frame = 0

    const draw = () => {
      frame = 0
      let moving = false
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

      for (const dot of dots) {
        const x = dot.x - cursor.x
        const y = dot.y - cursor.y
        const distance = Math.hypot(x, y) || 1
        const near = Math.max(0, 1 - distance / REACH)
        // Each dot is pulled toward a spot pushed away from the cursor.
        const goalX = (x / distance) * near * PUSH
        const goalY = (y / distance) * near * PUSH
        dot.vx = (dot.vx + (goalX - dot.dx) * 0.09) * 0.8
        dot.vy = (dot.vy + (goalY - dot.dy) * 0.09) * 0.8
        dot.dx += dot.vx
        dot.dy += dot.vy
        if (Math.abs(dot.vx) + Math.abs(dot.vy) > 0.02) moving = true

        ctx.fillStyle = near > 0 ? lit : rest
        ctx.beginPath()
        ctx.arc(dot.x + dot.dx, dot.y + dot.dy, RADIUS + near * 1.6, 0, Math.PI * 2)
        ctx.fill()
      }

      // Stop drawing once everything has settled.
      if (moving) frame = requestAnimationFrame(draw)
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

    const move = (event: PointerEvent) => {
      if (still) return
      cursor.x = event.clientX
      cursor.y = event.clientY
      wake()
    }
    // Let the dots settle when the cursor leaves or a finger lifts.
    const leave = (event: PointerEvent) => {
      if (event.type !== 'pointerleave' && event.pointerType === 'mouse') return
      cursor.x = cursor.y = -999
      wake()
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerdown', move)
    window.addEventListener('pointerup', leave)
    window.addEventListener('pointercancel', leave)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', move)
      window.removeEventListener('pointerup', leave)
      window.removeEventListener('pointercancel', leave)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [palette])

  return <canvas ref={ref} className="dots" aria-hidden="true" />
}
