import type { CSSProperties, ReactNode } from "react";
import Blobs from "./components/Blobs";
import Cursor from "./components/Cursor";
import ThemeSwitcher from "./components/ThemeSwitcher";
import { useSmoothScroll } from "./useSmoothScroll";
import { education, experience, leadership, profile, projects, skillRows, type Project } from "./data";

const sections = ["Experience", "Projects", "Skills", "Education", "Contact"];

function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section id={title.toLowerCase()} className="panel">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function Entries({ items }: { items: typeof experience }) {
  return (
    <div className="stack-list">
      {items.map((item) => (
        <article className="card" key={item.title}>
          <div className="entry-head">
            <h3>{item.title}</h3>
            {item.when && <p className="when">{item.when}</p>}
          </div>
          {item.text && <p>{item.text}</p>}
          {item.points && (
            <ul>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </div>
  );
}

function Latency({ caption, before, after }: NonNullable<Project["latency"]>) {
  const rows = [
    { label: "Before", seconds: before, className: "bar" },
    { label: "After", seconds: after, className: "bar bar-after" },
  ];
  return (
    <figure className="latency">
      <figcaption>{caption}</figcaption>
      <dl>
        {rows.map((row) => (
          <div key={row.label}>
            <dt>{row.label}</dt>
            <dd>
              <span className={row.className} style={{ "--w": `${(row.seconds / before) * 100}%` } as CSSProperties} />
              {row.seconds} s
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

export default function App() {
  useSmoothScroll();

  return (
    <>
      <Blobs />
      <header className="site-header">
        <nav className="wrap nav" aria-label="Primary">
          <a className="brand" href="#top">{profile.name}</a>
          <ul>
            {sections.map((title) => (
              <li key={title}>
                <a href={`#${title.toLowerCase()}`}>{title}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="top" className="wrap">
        <section className="intro" aria-labelledby="name">
          <div>
            <h1 id="name">{profile.name}</h1>
            <p className="lead">{profile.lead}</p>
            <p className="summary">{profile.summary}</p>
            <p className="actions">
              <a className="button" href="#projects">View projects</a>
              <External href={profile.github}>GitHub</External>
              <External href={profile.linkedin}>LinkedIn</External>
            </p>
          </div>
          <img className="photo" src={profile.photo} alt={`Portrait of ${profile.name}`} width="280" height="340" />
        </section>

        <Section title="Experience">
          <ol className="timeline">
            {experience.map((job) => (
              <li key={job.title}>
                <h3>{job.title}</h3>
                {job.when && <p className="when">{job.when}</p>}
                {job.text && <p>{job.text}</p>}
                {job.points && (
                  <ul>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </Section>

        <Section title="Projects">
          <div className="project-grid">
            {projects.map((project) => (
              <article
                className="card"
                key={project.title}
              >
                <h3>{project.title}</h3>
                <p>{project.text}</p>
                {project.latency && <Latency {...project.latency} />}
                {project.metrics && (
                  <dl className="metrics">
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <dt>{metric.label}</dt>
                        <dd>{metric.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {project.stack && <p className="stack">{project.stack}</p>}
                <p className="card-link">
                  <External href={project.link.href}>{project.link.label}</External>
                </p>
              </article>
            ))}
          </div>
        </Section>

        <Section title="Skills">
          <div className="marquee">
            {skillRows.map((row, index) => (
              <div className={index % 2 ? "marquee-row reverse" : "marquee-row"} key={index}>
                {/* The second copy makes the loop seamless. */}
                {[false, true].map((copy) => (
                  <ul key={String(copy)} aria-hidden={copy || undefined}>
                    {row.map((item) => (
                      <li key={item.name}>
                        <span className="skill-icon">
                          <img src={item.icon} alt="" width="28" height="28" />
                        </span>
                        {item.name}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            ))}
          </div>
        </Section>

        <Section title="Education">
          <Entries items={education} />
        </Section>

        <Section title="Leadership">
          <Entries items={leadership} />
        </Section>

        <Section title="Contact">
          <dl className="card-grid contact-grid">
            <div className="card">
              <dt>Email</dt>
              <dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd>
            </div>
            <div className="card">
              <dt>Phone</dt>
              <dd><a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a></dd>
            </div>
            <div className="card">
              <dt>Location</dt>
              <dd>{profile.location}</dd>
            </div>
            <div className="card">
              <dt>Elsewhere</dt>
              <dd>
                <External href={profile.linkedin}>LinkedIn</External>, <External href={profile.github}>GitHub</External>
              </dd>
            </div>
          </dl>
        </Section>
      </main>

      <Cursor />
      {import.meta.env.DEV && <ThemeSwitcher />}
    </>
  );
}
