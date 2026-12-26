import { useEffect, useLayoutEffect, useState } from 'react'
import { profile } from './data'
import Dots from './components/Dots'
import Intro from './components/Intro'
import Eyes from './components/Eyes'
import { palettes } from './components/palettes'
import { sections } from './sections'
import './styles/cards.css'
import './styles/page.css'

const PALETTE_KEY = 'palette'

export default function App() {
  const [id, setId] = useState(() => (import.meta.env.DEV ? localStorage.getItem(PALETTE_KEY) : null))
  const palette = palettes.find((p) => p.id === id) ?? palettes[0]

  // Set on the root so the intro and dots use the same colours.
  useLayoutEffect(() => {
    const root = document.documentElement.style
    root.setProperty('--cyan', palette.accent)
    root.setProperty('--violet', palette.second)
  }, [palette])

  // Fade each section in the first time it scrolls into view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('seen')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Intro />
      <Dots palette={palette.id} />

      <nav className="top" aria-label="Sections">
        <a className="home" href="#top">
          {profile.name}
        </a>
        <div className="jump">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              {s.label}
            </a>
          ))}
        </div>
        {/* For comparing colours while developing; visitors get the first palette. */}
        {import.meta.env.DEV && (
          <select
            aria-label="Colour palette"
            value={palette.id}
            onChange={(event) => {
              localStorage.setItem(PALETTE_KEY, event.target.value)
              setId(event.target.value)
            }}
          >
            {palettes.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        )}
      </nav>

      <main id="top">
        <header className="hero">
          <div>
            <h1>
              {profile.name.split(' ').map((word) => (
                <span key={word}>{word}</span>
              ))}
            </h1>
            <p>{profile.lead}</p>
            <p className="contact">
              <a href={profile.github} target="_blank" rel="noreferrer">
                github
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                linkedin
              </a>
              <a href={`mailto:${profile.email}`}>email</a>
            </p>
          </div>
          <Eyes />
        </header>

        {sections.map((s) => (
          <section key={s.id} id={s.id} className="block reveal">
            <h2>{s.label}</h2>
            {s.content()}
          </section>
        ))}

        <footer className="block reveal">
          <h2>say hello</h2>
          <p>
            <a className="mail" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </p>
          <p>{profile.location}</p>
        </footer>
      </main>
    </>
  )
}
