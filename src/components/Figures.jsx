import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import adaptTall from '../diagrams/adapt-tall.svg?raw'
import adaptWide from '../diagrams/adapt-wide.svg?raw'
import platformTall from '../diagrams/platform-tall.svg?raw'
import platformWide from '../diagrams/platform-wide.svg?raw'

const IMAGES = '/projects/figures'

function useSeen(ref, threshold = 0.35) {
  const [seen, setSeen] = useState(typeof IntersectionObserver === 'undefined')
  useEffect(() => {
    if (seen) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setSeen(true)
    }, { threshold })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [seen, ref, threshold])
  return seen
}

const DETECTION_TIMES = [
  { label: 'Engineers checking by hand', minutes: 30 },
  { label: 'My monitoring service', minutes: 2 },
]

function DetectionRace() {
  const ref = useRef(null)
  const seen = useSeen(ref)
  return (
    <div ref={ref} className={`pf-race ${seen ? 'is-running' : ''}`}>
      {DETECTION_TIMES.map(({ label, minutes }) => (
        <div key={label}>
          <p><span>{label}</span><span>~{minutes} min</span></p>
          <i><b style={{ width: `${(minutes / 30) * 100}%`, transitionDuration: `${minutes * 90}ms` }} /></i>
        </div>
      ))}
      <div className="pf-race__axis"><span>Wrong data appears</span><span>30 min</span></div>
    </div>
  )
}

const SWEEP_MS = 2400
const SWEEP_END = 76

const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2)

// Sweeps from left to right once the picture is reached, until the visitor takes over.
function useSweep(ref) {
  const reducedMotion = useReducedMotion()
  const seen = useSeen(ref, 0.6)
  const [position, setPosition] = useState(reducedMotion ? SWEEP_END : 0)
  const [isSweeping, setIsSweeping] = useState(!reducedMotion)

  useEffect(() => {
    if (!seen || !isSweeping) return
    let frame
    let startTime
    const step = (now) => {
      startTime ??= now
      const progress = Math.min(1, (now - startTime) / SWEEP_MS)
      setPosition(SWEEP_END * easeInOut(progress))
      if (progress < 1) frame = requestAnimationFrame(step)
      else setIsSweeping(false)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [seen, isSweeping])

  const moveTo = (next) => {
    setIsSweeping(false)
    setPosition(next)
  }
  return [position, moveTo]
}

function ImageWipe({ before, after, label }) {
  const ref = useRef(null)
  const [position, moveTo] = useSweep(ref)
  return (
    <div ref={ref} className="pf-wipe" style={{ '--wipe': `${position}%` }}>
      <img src={`${IMAGES}/${before.image}`} alt={before.alt} />
      <img className="pf-wipe__after" src={`${IMAGES}/${after.image}`} alt={after.alt} />
      <span>{after.label}</span>
      <span>{before.label}</span>
      <input type="range" min="0" max="100" value={Math.round(position)} aria-label={label} onChange={(event) => moveTo(Number(event.target.value))} />
    </div>
  )
}

function Cutout() {
  return (
    <ImageWipe
      label="Compare the photo with its background removed"
      before={{ image: 'photo.jpg', label: 'Original', alt: 'A puppy sitting on a forest path' }}
      after={{ image: 'photo-cutout.jpg', label: 'Background removed', alt: 'The same puppy with the forest removed' }}
    />
  )
}

function XrayHeatmap() {
  return (
    <ImageWipe
      label="Compare the chest X-ray with the model heatmap"
      before={{ image: 'xray.jpg', label: 'X-ray', alt: 'A chest X-ray' }}
      after={{ image: 'xray-heatmap.jpg', label: 'What the model looked at', alt: 'The same X-ray with a heatmap over one lung' }}
    />
  )
}

function EchelonAward() {
  return (
    <figure className="pf-photo">
      <img src={`${IMAGES}/echelon-award.webp`} width="1040" height="696" loading="lazy" alt="Aaryan on stage at Echelon Singapore, accepting a winner’s card from a sponsor" />
      <figcaption>Accepting one of the sponsor prizes on stage.</figcaption>
    </figure>
  )
}

const ADAPT_SUMMARY = 'How ADapt works: the advert, the market and the brief shape one strategy. '
  + 'The strategy drives the copy and the image, which make the localised ad.'

const PLATFORM_SUMMARY = 'How live data reaches the client: the cooling controls send it to an edge device on site, '
  + 'then to EnOS, then to the Java Spring Boot API, and finally to the TypeScript web app.'

function Diagram({ wide, tall, summary }) {
  return (
    <div className="pf-diagram" role="img" aria-label={summary}>
      <div className="pf-diagram__wide" dangerouslySetInnerHTML={{ __html: wide }} />
      <div className="pf-diagram__tall" dangerouslySetInnerHTML={{ __html: tall }} />
    </div>
  )
}

function AdaptPipeline() {
  return <Diagram wide={adaptWide} tall={adaptTall} summary={ADAPT_SUMMARY} />
}

function PlatformLayers() {
  return (
    <div className="pf-platform">
      <Diagram wide={platformWide} tall={platformTall} summary={PLATFORM_SUMMARY} />
      <small>Arrows show where the data goes. Highlighted: the layers I built on, both running as Docker containers on Kubernetes.</small>
    </div>
  )
}

const QUESTIONS = [
  {
    text: 'Are your FKM rubber watch straps BPA-free and safe for kids?',
    evidence: 'The rubber straps are BPA-free and non-toxic. We recommend adult supervision for children wearing any watch.',
  },
  { text: 'Do you offer carbon-neutral shipping?' },
]

const REVIEWS = {
  waiting: { status: 'Waiting for you', tone: '' },
  approved: { status: 'Approved', tone: 'is-go', result: 'The customer sees the reply.' },
  rejected: { status: 'Rejected', tone: 'is-stop', result: 'The reply is withheld.' },
}

function ApprovalGate() {
  const [question, setQuestion] = useState(QUESTIONS[0])
  const [review, setReview] = useState('waiting')
  const hasEvidence = Boolean(question.evidence)
  const { status, tone, result } = REVIEWS[review]

  const ask = (next) => {
    setQuestion(next)
    setReview('waiting')
  }

  return (
    <div className="pf-gate">
      <div className="pf-gate__questions">
        {QUESTIONS.map((option) => (
          <button key={option.text} type="button" aria-pressed={option === question} onClick={() => ask(option)}>“{option.text}”</button>
        ))}
      </div>
      <ol className="pf-steps">
        <li className={hasEvidence ? 'is-go' : 'is-stop'}><b>Evidence</b>{hasEvidence ? <><q>{question.evidence}</q><cite>From BOLDR’s FAQ</cite></> : 'Nothing in BOLDR’s documents'}</li>
        <li className={hasEvidence ? 'is-go' : ''}><b>Draft</b>{hasEvidence ? 'Written from that evidence' : 'Not written'}</li>
        <li className={hasEvidence ? tone : ''}><b>Person</b>{hasEvidence ? status : 'Gets the question'}</li>
      </ol>
      <div className="pf-gate__result" aria-live="polite">
        {!hasEvidence && <p>The AI won’t guess. The question goes to a person, and their answer can become a new FAQ entry.</p>}
        {hasEvidence && result && <p>{result} Nothing reaches a customer without this step.</p>}
        {hasEvidence && !result && (
          <>
            <p>You’re on BOLDR’s support team. Send the reply?</p>
            <div className="pf-actions">
              <button type="button" className="pf-button" onClick={() => setReview('approved')}>Approve</button>
              <button type="button" className="pf-button pf-button--outline" onClick={() => setReview('rejected')}>Reject</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

const REVIEWERS = [
  { name: 'Researcher', job: 'Finds papers, writes the review', papers: 60 },
  { name: 'Peer reviewer', job: 'Audits the draft claim by claim', papers: 26 },
  { name: 'Claim verifier', job: 'Checks claims against the papers', papers: 12 },
]
const PAPERS = Array.from({ length: 200 }, (_, i) => (i * 37) % 200)

function PaperReview() {
  const [active, setActive] = useState(0)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return
    const timer = setInterval(() => setActive((current) => (current + 1) % REVIEWERS.length), 2200)
    return () => clearInterval(timer)
  }, [reducedMotion])

  return (
    <div className="pf-papers">
      <div className="pf-papers__dots" role="img" aria-label="200 dots, one for each paper">
        {PAPERS.map((order) => <i key={order} className={order < REVIEWERS[active].papers ? 'is-on' : undefined} />)}
      </div>
      <ol className="pf-steps">
        {REVIEWERS.map(({ name, job }, i) => <li key={name} className={i === active ? 'is-active' : undefined}><b>{name}</b>{job}</li>)}
      </ol>
      <small>An illustration: each dot is about one paper in the library.</small>
    </div>
  )
}

const DECISION_POINTS = [
  { x: 70, y: 70, name: 'Question', text: 'Which database should our app use?' },
  { x: 240, y: 70, name: 'Leaning', text: 'Leaning PostgreSQL for orders.' },
  { x: 410, y: 70, name: 'Decided', text: 'Use PostgreSQL for orders: strong relational needs and multi-table transactions.' },
  { x: 570, y: 70, name: 'Worked', text: 'Outcome: it worked. Reporting queries stayed simple.' },
  { x: 410, y: 185, name: 'Reopened', text: 'New context, notifications. MongoDB is worth testing.' },
  { x: 570, y: 185, name: 'Now', text: 'Current direction: prototype with PostgreSQL JSON first.' },
]
const DECISION_LINKS = [[0, 1], [1, 2], [2, 3], [1, 4], [4, 5]]

function DecisionHistory() {
  const [selected, setSelected] = useState(2)

  const onKeyDown = (event, i) => {
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    setSelected(i)
  }

  return (
    <div className="pf-decision">
      <svg viewBox="0 0 640 225" role="group" aria-label="A decision that branches">
        {DECISION_LINKS.map(([from, to]) => {
          const a = DECISION_POINTS[from]
          const b = DECISION_POINTS[to]
          const middle = (a.x + b.x) / 2
          return <path key={`${from}-${to}`} d={`M${a.x} ${a.y}C${middle} ${a.y} ${middle} ${b.y} ${b.x} ${b.y}`} strokeDasharray={a.y === b.y ? undefined : '7 6'} />
        })}
        {DECISION_POINTS.map(({ x, y, name }, i) => (
          <g key={name} role="button" tabIndex={0} aria-label={name} aria-pressed={i === selected} onClick={() => setSelected(i)} onKeyDown={(event) => onKeyDown(event, i)}>
            <circle className="pf-decision__target" cx={x} cy={y} r="30" />
            <circle cx={x} cy={y} r={i === selected ? 17 : 11} />
            <text x={x} y={y - 30} textAnchor="middle">{name}</text>
          </g>
        ))}
      </svg>
      <p aria-live="polite">{DECISION_POINTS[selected].text}</p>
    </div>
  )
}

const FIGURES = {
  detection: DetectionRace,
  platform: PlatformLayers,
  cutout: Cutout,
  approval: ApprovalGate,
  papers: PaperReview,
  adaptPipeline: AdaptPipeline,
  echelonAward: EchelonAward,
  decision: DecisionHistory,
  xray: XrayHeatmap,
}

export default function Figure({ name }) {
  const Content = FIGURES[name]
  return <div className="pf-figure"><Content /></div>
}
