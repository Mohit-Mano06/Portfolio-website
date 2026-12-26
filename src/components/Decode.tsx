import { useEffect, useState } from 'react'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+=<>/\\[]{}'
const DURATION = 1800
const HOLD = 600

const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]

/** Scrambled characters that lock into `text` from left to right. */
export default function Decode({ text, onDone }: { text: string; onDone: () => void }) {
  const [frame, setFrame] = useState({ locked: 0, output: '' })

  useEffect(() => {
    let raf = 0
    let timeout = 0
    let start = 0
    let lastSwap = 0

    const tick = (now: number) => {
      start ||= now
      const locked = Math.floor(Math.min((now - start) / DURATION, 1) * text.length)
      // Swap glyphs about 20 times a second so they stay readable.
      if (now - lastSwap > 50 || locked === text.length) {
        lastSwap = now
        const rest = [...text.slice(locked)].map((c) => (c === ' ' ? ' ' : randomGlyph())).join('')
        setFrame({ locked, output: text.slice(0, locked) + rest })
      }
      if (locked < text.length) raf = requestAnimationFrame(tick)
      else timeout = window.setTimeout(onDone, HOLD)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timeout)
    }
  }, [text, onDone])

  return (
    <h1 className="decode" aria-label={text}>
      <span aria-hidden="true">
        <span className="decode-locked">{frame.output.slice(0, frame.locked)}</span>
        <span className="decode-noise">{frame.output.slice(frame.locked)}</span>
      </span>
    </h1>
  )
}
