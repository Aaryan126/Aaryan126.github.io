import { Fragment, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useSignals } from '../hooks/useSignals'
import { background, claims, credentials, experience, nextSteps, profile, projects } from '../data/portfolio'
import ClaimCheck from './ClaimCheck'
import ClaimSection, { SignalEdge } from './ClaimSection'
import JobFigure from './JobFigure'
import SiteHeader from './SiteHeader'

const claimedProjects = new Set(claims.flatMap(({ proofs }) => proofs.map(({ project }) => project)))
const sideProjects = projects.filter(({ slug }) => !claimedProjects.has(slug))

function ContactActions() {
  return (
    <div className="pf-actions">
      <a className="pf-button" href={profile.resumePdf} download={profile.resumeFileName}>Download resume</a>
      <a className="pf-button pf-button--outline" href={`mailto:${profile.email}`}>Email me</a>
    </div>
  )
}

function Hero() {
  return (
    <section className="pf-shell pf-hero" aria-labelledby="hero-title">
      <div>
        <h1 id="hero-title">{profile.headline}</h1>
        <p>{profile.introduction}</p>
        <p>{profile.availability}.</p>
        <ContactActions />
      </div>
      <img src="/projects/boldr-signaldesk-echelon.webp" alt="Aaryan presenting SignalDesk on stage at Echelon Singapore" />
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="pf-experience pf-tone-pale">
      <div className="pf-shell">
        <h2>Work experience</h2>
        <ol>
          {experience.map(({ company, role, dates, figure, points }) => (
            <li key={company}>
              <JobFigure name={figure} />
              <div>
                <h3>{company}</h3>
                <p>{role}</p>
                <p>{dates}</p>
              </div>
              <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function SideProjects() {
  return (
    <div>
      <h2>Side projects</h2>
      <div className="pf-side">
        {sideProjects.map((project) => (
          <a key={project.slug} href={project.link} target="_blank" rel="noreferrer">
            <img src={project.image} alt="" loading="lazy" />
            <strong>{project.title}</strong>
            <span>{project.summary}</span>
          </a>
        ))}
      </div>
    </div>
  )
}

function Background() {
  return (
    <div>
      <h2>Background</h2>
      <div className="pf-background">
        {background.map(({ title, lines }) => (
          <div key={title}>
            <h3>{title}</h3>
            {lines.map((line) => <p key={line}>{line}</p>)}
          </div>
        ))}
      </div>
      <details className="pf-credentials">
        <summary>See all {credentials.length} certifications</summary>
        <ul>{credentials.map((credential) => <li key={credential}>{credential}</li>)}</ul>
      </details>
    </div>
  )
}

function Next() {
  return (
    <section id="next" className="pf-next pf-tone-blue">
      <div className="pf-shell">
        <h2>What I want to do next</h2>
        <ol>
          {nextSteps.map(({ when, what }) => <li key={when}><b>{when}</b>{what}</li>)}
        </ol>
        <ContactActions />
        <footer>
          <span>{profile.email}</span>
          <nav aria-label="Elsewhere">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </nav>
        </footer>
      </div>
    </section>
  )
}

export default function PortfolioSite() {
  const location = useLocation()
  useSignals()

  useEffect(() => {
    const section = new URLSearchParams(location.search).get('section')
    if (!section) return
    const frame = requestAnimationFrame(() => {
      document.getElementById(section)?.scrollIntoView({ behavior: 'instant', block: 'start' })
    })
    return () => cancelAnimationFrame(frame)
  }, [location.search])

  return (
    <div className="pf-site">
      <SiteHeader />
      <main>
        <Hero />
        <SignalEdge from="plain" to="pale" seed={7} />
        <Experience />
        {claims.map((claim, i) => (
          <Fragment key={claim.id}>
            <SignalEdge from={claims[i - 1]?.tone ?? 'pale'} to={claim.tone} seed={i + 1} />
            <ClaimSection claim={claim} />
          </Fragment>
        ))}
        <SignalEdge from={claims.at(-1).tone} to="plain" seed={5} />
        <section className="pf-shell pf-more">
          <SideProjects />
          <Background />
        </section>
        <ClaimCheck />
        <SignalEdge from="pale" to="blue" seed={6} />
        <Next />
      </main>
    </div>
  )
}
