import '../styles/timeline.css'

export type Entry = { heading: string; sub: string; when?: string; points?: string[] }

/** Cards down a thin line, newest first. */
export default function Timeline({ entries }: { entries: Entry[] }) {
  return (
    <ol className="roles">
      {entries.map((entry) => (
        <li key={entry.heading}>
          <article className="card role">
            <header>
              <h3>
                {entry.heading}
                {entry.when?.endsWith('present') && <span className="present-tag">Present</span>}
              </h3>
              <p className="role-title">{entry.sub}</p>
              {entry.when && <p className="role-when">{entry.when}</p>}
            </header>
            {entry.points && (
              <ul>
                {entry.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </article>
        </li>
      ))}
    </ol>
  )
}
