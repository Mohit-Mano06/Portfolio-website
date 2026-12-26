import { useState, type CSSProperties } from 'react'
import githubIcon from '../assets/skills/github.svg'
import { projects } from '../data'
import '../styles/projects.css'

const KEY_TOOLS = 5

function Project({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const [all, setAll] = useState(false)
  const tools = project.stack.split(', ')
  const hidden = tools.length - KEY_TOOLS

  return (
    <article className="project" style={{ '--i': index } as CSSProperties}>
      <div className="project-main">
        <p className="project-count">
          {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          {project.status && <span className="badge">{project.status}</span>}
        </p>
        <h3>{project.title}</h3>
        {project.stat && (
          <p className="stat">
            <strong>{project.stat.value}</strong> {project.stat.label}
          </p>
        )}
        <p>{project.text}</p>
        {project.result && <p className="project-detail">{project.result}</p>}

        <ul className="chips">
          {(all ? tools : tools.slice(0, KEY_TOOLS)).map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
          {hidden > 0 && (
            <li>
              <button type="button" aria-expanded={all} onClick={() => setAll(!all)}>
                {all ? 'show less' : `+${hidden} more`}
              </button>
            </li>
          )}
        </ul>

        <a className="repo" href={project.href} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`}>
          <img src={githubIcon} alt="" />
          GitHub
        </a>
      </div>

      <ol className="flow" aria-label="How it flows">
        {project.pipeline.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </article>
  )
}

export default function Projects() {
  return (
    <div className="stack">
      {projects.map((project, index) => (
        <Project key={project.title} project={project} index={index} />
      ))}
    </div>
  )
}
