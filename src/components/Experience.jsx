import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { experience } from '../data/portfolio'
import { startDotField } from '../lib/dotField'

const SWITCH_MS = 3500

function DotPicture({ shape, label }) {
  const still = useReducedMotion()
  const canvasRef = useRef(null)
  const fieldRef = useRef(null)

  useEffect(() => {
    const field = startDotField(canvasRef.current, { still })
    fieldRef.current = field
    return field.stop
  }, [still])

  useEffect(() => fieldRef.current.show(shape), [shape, still])

  return <canvas ref={canvasRef} role="img" aria-label={label} />
}

export default function Experience() {
  const still = useReducedMotion()
  const [job, setJob] = useState(experience[0])
  const [current, setCurrent] = useState(0)
  const pictureCount = job.pictures.length

  useEffect(() => {
    if (pictureCount < 2 || still) return
    const timer = setInterval(() => setCurrent((previous) => (previous + 1) % pictureCount), SWITCH_MS)
    return () => clearInterval(timer)
  }, [pictureCount, still])

  const openJob = (next) => {
    setJob(next)
    setCurrent(0)
  }

  return (
    <section id="experience" className="pf-experience pf-tone-pale">
      <div className="pf-shell">
        <h2>Work experience</h2>
        <div className="pf-experience__layout">
          <div className="pf-experience__jobs">
            {experience.map((option) => (
              <div key={option.company}>
                <button type="button" aria-expanded={option === job} onClick={() => openJob(option)}>
                  <strong>{option.company}</strong>
                  <span>{option.role}</span>
                  <span>{option.dates}</span>
                </button>
                {option === job && <ul>{option.points.map((point) => <li key={point}>{point}</li>)}</ul>}
              </div>
            ))}
          </div>
          <DotPicture {...job.pictures[current]} />
        </div>
      </div>
    </section>
  )
}
