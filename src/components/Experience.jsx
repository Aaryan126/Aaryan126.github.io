import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { experience } from '../data/portfolio'
import { startDotField } from '../lib/dotField'

const SWITCH_MS = 2000
const TURN_PER_PIXEL = 0.01

function DotPicture({ shape, label, onTurn }) {
  const still = useReducedMotion()
  const canvasRef = useRef(null)
  const fieldRef = useRef(null)
  const dragX = useRef(null)

  useEffect(() => {
    const field = startDotField(canvasRef.current, { still })
    fieldRef.current = field
    return field.stop
  }, [still])

  useEffect(() => fieldRef.current.show(shape), [shape, still])

  const startDrag = (event) => {
    dragX.current = event.clientX
    event.currentTarget.setPointerCapture(event.pointerId)
    onTurn()
  }
  const drag = (event) => {
    if (dragX.current === null) return
    fieldRef.current.turnBy((dragX.current - event.clientX) * TURN_PER_PIXEL)
    dragX.current = event.clientX
  }
  const endDrag = () => {
    dragX.current = null
  }
  const dragHandlers = onTurn && { onPointerDown: startDrag, onPointerMove: drag, onPointerUp: endDrag, onPointerCancel: endDrag }

  return <canvas ref={canvasRef} className={onTurn && 'is-turnable'} role="img" aria-label={label} {...dragHandlers} />
}

function JobPicture({ pictures, current, onChoose, onHold }) {
  const hasChoice = pictures.length > 1

  return (
    <div className="pf-experience__picture">
      <DotPicture {...pictures[current]} onTurn={hasChoice ? onHold : undefined} />
      <div className="pf-experience__objects">
        {hasChoice && pictures.map(({ shape, label }, i) => (
          <button key={shape} type="button" aria-pressed={i === current} onClick={() => onChoose(i)}>{label}</button>
        ))}
      </div>
    </div>
  )
}

export default function Experience() {
  const still = useReducedMotion()
  const [job, setJob] = useState(experience[0])
  const [current, setCurrent] = useState(0)
  const [isSwitching, setIsSwitching] = useState(true)
  const pictureCount = job.pictures.length

  useEffect(() => {
    if (pictureCount < 2 || !isSwitching || still) return
    const timer = setInterval(() => setCurrent((previous) => (previous + 1) % pictureCount), SWITCH_MS)
    return () => clearInterval(timer)
  }, [pictureCount, isSwitching, still])

  const openJob = (next) => {
    setJob(next)
    setCurrent(0)
    setIsSwitching(true)
  }
  const choosePicture = (i) => {
    setCurrent(i)
    setIsSwitching(false)
  }

  return (
    <section id="experience" className="pf-experience pf-tone-pale">
      <div className="pf-shell">
        <h2>Work experience</h2>
        <div className="pf-experience__layout">
          <div>
            <div className="pf-experience__jobs">
              {experience.map((option) => (
                <button key={option.company} type="button" aria-pressed={option === job} onClick={() => openJob(option)}>{option.company}</button>
              ))}
            </div>
            <div className="pf-experience__details" aria-live="polite">
              <p>{job.role}</p>
              <p>{job.dates}</p>
              <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </div>
          </div>
          <JobPicture pictures={job.pictures} current={current} onChoose={choosePicture} onHold={() => setIsSwitching(false)} />
        </div>
      </div>
    </section>
  )
}
