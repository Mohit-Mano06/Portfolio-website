import { useCallback, useEffect, useState } from 'react'
import Decode from './Decode'
import '../styles/intro.css'

const SEEN_KEY = 'intro-seen'

// Plays once per browser session, and on every refresh while developing.
const shouldPlay = () => import.meta.env.DEV || !sessionStorage.getItem(SEEN_KEY)

/** "WELCOME" decoding over the page, then fading away. Any key or click skips it. */
export default function Intro() {
  const [playing] = useState(shouldPlay)
  const [done, setDone] = useState(false)

  const finish = useCallback(() => {
    sessionStorage.setItem(SEEN_KEY, '1')
    setDone(true)
  }, [])

  useEffect(() => {
    if (!playing || done) return
    const skip = (event: Event) => {
      if (event instanceof KeyboardEvent) {
        if (event.ctrlKey || event.metaKey || event.altKey) return
        // Stops the key that skips (space, arrows) from also scrolling the page.
        event.preventDefault()
      }
      finish()
    }
    window.addEventListener('keydown', skip)
    window.addEventListener('click', skip)
    return () => {
      window.removeEventListener('keydown', skip)
      window.removeEventListener('click', skip)
    }
  }, [playing, done, finish])

  if (!playing) return null

  return (
    <div className={done ? 'intro-screen intro-done' : 'intro-screen'}>
      <Decode text="WELCOME" onDone={finish} />
      <p className="skip-hint">{window.matchMedia('(pointer: coarse)').matches ? 'tap to skip' : 'press any key or click to skip'}</p>
    </div>
  )
}
