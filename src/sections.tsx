import type { CSSProperties, ReactNode } from 'react'
import { commits, education, leadership, skillGroups } from './data'
import Projects from './components/Projects'
import Timeline from './components/Timeline'

function Skills() {
  return (
    <div className="grid">
      {skillGroups.map((group) => (
        <article key={group.title} className="card">
          <h3>{group.title}</h3>
          <ul className="skills">
            {group.skills.map((s) => (
              <li key={s.name} style={{ '--brand': s.color } as CSSProperties}>
                <img src={s.icon} alt="" />
                {s.name}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  )
}

// Job titles read "role, company".
const jobs = commits.map(({ title, when, points }) => {
  const [role, company] = title.split(', ')
  return { heading: company, sub: role, when, points }
})

const studies = education.map(({ title, when, text }) => ({ heading: text, sub: title, when }))

// Titles read "role, organisation".
const posts = leadership.map(({ title, text }) => {
  const [role, ...organisation] = title.split(', ')
  return { heading: organisation.join(', '), sub: role, points: [text] }
})

export type Section = {
  id: string
  label: string
  content: () => ReactNode
}

export const sections: Section[] = [
  { id: 'projects', label: 'projects', content: () => <Projects /> },
  { id: 'skills', label: 'skills', content: () => <Skills /> },
  { id: 'experience', label: 'experience', content: () => <Timeline entries={jobs} /> },
  { id: 'education', label: 'education', content: () => <Timeline entries={studies} /> },
  { id: 'leadership', label: 'leadership', content: () => <Timeline entries={posts} /> },
]
