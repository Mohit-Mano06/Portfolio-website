import { useEffect, useRef } from 'react'
import '../styles/network.css'

const LAYERS = [3, 5, 5, 2]
const REACH = 110 // how close the cursor must be to light a node
const TRAVEL = 900 // milliseconds for a pulse to cross one gap

type Node = { x: number; y: number; layer: number; glow: number }
type Pulse = { from: Node; to: Node; start: number }

/** A small neural network: pulses run left to right, and nodes near the cursor fire. */
export default function Network() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const style = getComputedStyle(document.documentElement)
    const lit = style.getPropertyValue('--cyan')
    const line = style.getPropertyValue('--line')
    const bg = style.getPropertyValue('--bg')
    const cursor = { x: -999, y: -999 }
    let nodes: Node[] = []
    let pulses: Pulse[] = []
    let width = 0
    let height = 0
    let frame = 0
    let lastInput = 0

    const nextFrom = (node: Node) => nodes.filter((n) => n.layer === node.layer + 1)

    // Start a pulse from a node toward a random node in the next layer.
    const fire = (from: Node, now: number) => {
      const targets = nextFrom(from)
      if (targets.length) pulses.push({ from, to: targets[Math.floor(Math.random() * targets.length)], start: now })
    }

    const draw = (now: number) => {
      ctx.clearRect(0, 0, width, height)

      // A steady trickle of input, so it is alive without a cursor.
      if (!still && now - lastInput > 450) {
        lastInput = now
        const inputs = nodes.filter((n) => n.layer === 0)
        const input = inputs[Math.floor(Math.random() * inputs.length)]
        input.glow = 1
        fire(input, now)
      }

      ctx.strokeStyle = line
      ctx.lineWidth = 1
      for (const from of nodes) {
        for (const to of nextFrom(from)) {
          ctx.beginPath()
          ctx.moveTo(from.x, from.y)
          ctx.lineTo(to.x, to.y)
          ctx.stroke()
        }
      }

      const arrived: Node[] = []
      pulses = pulses.filter((pulse) => {
        const t = (now - pulse.start) / TRAVEL
        if (t >= 1) {
          arrived.push(pulse.to)
          return false
        }
        const x = pulse.from.x + (pulse.to.x - pulse.from.x) * t
        const y = pulse.from.y + (pulse.to.y - pulse.from.y) * t
        ctx.fillStyle = lit
        ctx.beginPath()
        ctx.arc(x, y, 2.5, 0, Math.PI * 2)
        ctx.fill()
        return true
      })
      for (const node of arrived) {
        node.glow = 1
        fire(node, now)
      }

      for (const node of nodes) {
        const near = Math.max(0, 1 - Math.hypot(node.x - cursor.x, node.y - cursor.y) / REACH)
        const glow = Math.max(node.glow, near)
        node.glow *= 0.94

        ctx.fillStyle = bg
        ctx.beginPath()
        ctx.arc(node.x, node.y, 9 + near * 4, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = lit
        ctx.globalAlpha = glow
        ctx.fill()
        ctx.globalAlpha = 1
        ctx.strokeStyle = lit
        ctx.lineWidth = 1.5
        ctx.stroke()
      }

      if (!still) frame = requestAnimationFrame(draw)
    }

    const resize = () => {
      const ratio = window.devicePixelRatio || 1
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      pulses = []
      nodes = LAYERS.flatMap((count, layer) =>
        Array.from({ length: count }, (_, i) => ({
          x: 16 + (layer * (width - 32)) / (LAYERS.length - 1),
          y: ((i + 0.5) * height) / count,
          layer,
          glow: 0,
        })),
      )
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(draw)
    }

    const move = (event: PointerEvent) => {
      if (still) return
      const box = canvas.getBoundingClientRect()
      cursor.x = event.clientX - box.left
      cursor.y = event.clientY - box.top
    }
    // A click or tap fires the nearest node.
    const press = (event: PointerEvent) => {
      move(event)
      const node = nodes.find((n) => Math.hypot(n.x - cursor.x, n.y - cursor.y) < 24)
      if (!node || still) return
      node.glow = 1
      for (let i = 0; i < 3; i++) fire(node, performance.now())
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerdown', press)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', press)
    }
  }, [])

  return <canvas ref={ref} className="network" aria-hidden="true" />
}
