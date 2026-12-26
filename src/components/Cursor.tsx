import { useEffect, useRef } from 'react'
import '../styles/cursor.css'

export const cursorStyles = [
  { id: 'default', label: 'normal cursor' },
  { id: 'figma', label: 'figma style' },
  { id: 'ring', label: 'dot and ring' },
  { id: 'blend', label: 'blend circle' },
  { id: 'snap', label: 'snapping outline' },
]

// Custom cursors only make sense with a mouse or trackpad.
export const hasMouse = () => window.matchMedia('(pointer: fine)').matches

/** What the figma-style name tag says over a given element. */
function tagFor(target: HTMLElement | null) {
  if (!target) return 'you'
  const href = target.getAttribute('href')
  if (!href) return 'click'
  if (href.startsWith('mailto:')) return 'email'
  return href.startsWith('#') ? 'jump' : 'open'
}

export default function Cursor({ kind }: { kind: string }) {
  const root = useRef<HTMLDivElement>(null)
  const active = kind !== 'default' && hasMouse()

  useEffect(() => {
    if (!active) return
    const cursor = root.current!
    const [dot, shape] = cursor.children as unknown as HTMLElement[]
    const tag = shape.querySelector('span')!
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mouse = { x: 0, y: 0 }
    const trail = { x: 0, y: 0 }
    let shown = false
    let frame = 0

    const place = (element: HTMLElement, x: number, y: number) => {
      element.style.translate = `${x}px ${y}px`
    }

    // Runs every frame, so it keeps up with scrolling under a still mouse.
    const draw = () => {
      const under = document.elementFromPoint(mouse.x, mouse.y)
      const link = under?.closest<HTMLElement>('a, button') ?? null
      // The dropdowns keep the normal cursor.
      cursor.hidden = !shown || !!under?.closest('select')
      cursor.classList.toggle('over', !!link || (kind === 'blend' && !!under?.closest('h1, h2')))

      const ease = still ? 1 : 0.2
      trail.x += (mouse.x - trail.x) * ease
      trail.y += (mouse.y - trail.y) * ease
      place(dot, mouse.x, mouse.y)

      if (kind === 'snap') {
        const box = link?.getBoundingClientRect()
        place(shape, box ? box.left - 6 : mouse.x - 14, box ? box.top - 4 : mouse.y - 14)
        shape.style.width = `${box ? box.width + 12 : 28}px`
        shape.style.height = `${box ? box.height + 8 : 28}px`
        shape.style.borderRadius = box ? '8px' : '14px'
      } else if (kind === 'ring') {
        place(shape, trail.x, trail.y)
      } else {
        place(shape, mouse.x, mouse.y)
      }
      if (kind === 'figma') tag.textContent = tagFor(link)

      frame = requestAnimationFrame(draw)
    }

    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      mouse.x = event.clientX
      mouse.y = event.clientY
      if (!shown) Object.assign(trail, mouse)
      shown = true
    }
    const leave = () => {
      shown = false
    }

    document.documentElement.classList.add('custom-cursor')
    window.addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', leave)
    frame = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(frame)
      document.documentElement.classList.remove('custom-cursor')
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [kind, active])

  if (!active) return null

  return (
    <div ref={root} key={kind} className={`cursor cursor-${kind}`} aria-hidden="true" hidden>
      <i className="cursor-dot" />
      <i className="cursor-shape">
        {kind === 'figma' && (
          <svg width="28" height="28" viewBox="0 0 20 20">
            <path d="M1 1l6.5 17 2.4-7.1L17 8.5z" />
          </svg>
        )}
        <span />
      </i>
    </div>
  )
}
