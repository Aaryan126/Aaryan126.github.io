import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useSignals } from '../hooks/useSignals'
import { claims, projects } from '../data/portfolio'
import ClaimSection, { SignalEdge } from './ClaimSection'
import SiteHeader from './SiteHeader'

const caseStudies = projects.filter((project) => project.decisions)

function Decisions({ project }) {
  const claim = {
    id: 'decisions',
    tone: 'pale',
    title: 'Three decisions that shaped it',
    intro: project.summary,
    proofs: project.decisions.map(({ number, title, text }) => ({ label: String(Number(number)), title, text })),
  }
  return <ClaimSection claim={claim} />
}

export default function CaseStudyPage() {
  const { slug } = useParams()
  const project = caseStudies.find((item) => item.slug === slug)
  useSignals()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [slug])

  if (!project) return <Navigate to="/" replace />

  const home = claims.find(({ proofs }) => proofs.some((proof) => proof.project === slug))
  const nextProject = caseStudies[(caseStudies.indexOf(project) + 1) % caseStudies.length]

  return (
    <div className="pf-site pf-case">
      <SiteHeader />
      <main>
        <section className="pf-shell pf-case__hero">
          <Link to={`/?section=${home.id}`}>Back to all work</Link>
          <h1>{project.subtitle}</h1>
          <dl>
            <div><dt>Project</dt><dd>{project.title}, {project.year}</dd></div>
            <div><dt>My role</dt><dd>{project.role}</dd></div>
            <div><dt>Result</dt><dd>{project.outcome}</dd></div>
          </dl>
          <img src={project.image} alt={`${project.title} preview`} style={{ objectPosition: project.imagePosition }} />
        </section>

        <SignalEdge from="plain" to="blue" seed={1} />
        <section className="pf-tone-blue">
          <div className="pf-shell pf-case__split">
            <div>
              <h2>The challenge</h2>
              <p>{project.challenge}</p>
            </div>
            <div>
              <h3>What it had to do</h3>
              <ul>{project.constraints.map((constraint) => <li key={constraint}>{constraint}</li>)}</ul>
            </div>
          </div>
        </section>

        <SignalEdge from="blue" to="pale" seed={2} />
        <Decisions key={slug} project={project} />

        <SignalEdge from="pale" to="plain" seed={3} />
        <section className="pf-shell pf-case__split">
          <div>
            <h2>Looking back</h2>
            <p>{project.reflection}</p>
          </div>
          <div>
            <h3>Built with</h3>
            <p>{project.tech.join(', ')}</p>
            <div className="pf-actions">
              <a className="pf-button" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel}</a>
              {project.video && <a className="pf-button pf-button--outline" href={project.video} target="_blank" rel="noreferrer">Watch the demo</a>}
            </div>
          </div>
        </section>

        <SignalEdge from="plain" to="deep" seed={4} />
        <section className="pf-case__next pf-tone-deep">
          <div className="pf-shell">
            <p>Next case study</p>
            <h2><Link to={`/work/${nextProject.slug}`}>{nextProject.title}: {nextProject.subtitle}</Link></h2>
          </div>
        </section>
      </main>
    </div>
  )
}
