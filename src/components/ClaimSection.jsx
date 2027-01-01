import { Link } from 'react-router-dom'
import { projects } from '../data/portfolio'
import Figure from './Figures'

export function SignalEdge({ from, to, seed }) {
  return (
    <canvas
      className="pf-edge"
      data-signal="edge"
      data-seed={seed}
      style={{ background: `var(--pf-tone-${from})`, color: `var(--pf-tone-${to})` }}
      aria-hidden="true"
    />
  )
}

function ProjectLinks({ slug }) {
  const project = projects.find((item) => item.slug === slug)
  const isStoreLink = !project.link.startsWith('https://github.com')
  return (
    <p className="pf-proof__links">
      {project.decisions && <Link to={`/work/${slug}`}>Read the case study</Link>}
      <a href={project.link} target="_blank" rel="noreferrer">{isStoreLink ? project.linkLabel : 'View the code'}</a>
      {project.video && <a href={project.video} target="_blank" rel="noreferrer">Watch the demo</a>}
    </p>
  )
}

function Awards({ awards }) {
  return (
    <ul className="pf-awards">
      {awards.map(({ result, event, text, video }) => (
        <li key={event}>
          <h4>{result}</h4>
          <p>{event}</p>
          <p>{text}{video && <> <a href={video} target="_blank" rel="noreferrer">Watch the film</a></>}</p>
        </li>
      ))}
    </ul>
  )
}

function Proof({ id, proof }) {
  return (
    <article id={id} data-proof>
      {proof.source && <p className="pf-proof__source">{proof.source}</p>}
      <h3>{proof.title}</h3>
      {proof.text && <p>{proof.text}</p>}
      {proof.figure && <Figure name={proof.figure} />}
      {proof.stats && (
        <dl className="pf-stats">
          {proof.stats.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      )}
      {proof.awards && <Awards awards={proof.awards} />}
      {proof.project && <ProjectLinks slug={proof.project} />}
    </article>
  )
}

export default function ClaimSection({ claim }) {
  const proofId = (i) => `${claim.id}-${i + 1}`
  const showProof = (i) => document.getElementById(proofId(i))?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <section id={claim.id} className={`pf-claim pf-tone-${claim.tone}`} data-claim>
      <div className="pf-shell pf-claim__layout">
        <div className="pf-claim__statement">
          <h2>{claim.title}</h2>
          {claim.intro && <p>{claim.intro}</p>}
          <canvas data-signal="claim" aria-hidden="true" />
          <ol>
            {claim.proofs.map((proof, i) => (
              <li key={proof.label}><button type="button" data-proof-tab onClick={() => showProof(i)}>{proof.label}</button></li>
            ))}
          </ol>
        </div>
        <div className="pf-claim__proofs">
          {claim.proofs.map((proof, i) => <Proof key={proof.label} id={proofId(i)} proof={proof} />)}
        </div>
      </div>
    </section>
  )
}
