import { DOT_COUNT, dotShapes } from './dotShapes'
import { prepareCanvas } from './canvas'

const SETTLE_SECONDS = 0.6

const createDots = () => Array.from({ length: DOT_COUNT }, () => ({
  x: Math.random(),
  y: Math.random(),
  speed: 5 + Math.random() * 7,
}))

// Draws one field of dots that flows into whichever shape is shown.
export function startDotField(canvas, { still }) {
  const dots = createDots()
  let shape = null
  let shownAt = null
  let turn = 0
  let previous = 0
  let frame = 0

  const paint = (now) => {
    frame = requestAnimationFrame(paint)
    const { top, bottom, width: visibleWidth } = canvas.getBoundingClientRect()
    if (!shape || !visibleWidth || bottom < 0 || top > window.innerHeight) return

    const time = still ? 0 : now / 1000
    const elapsed = Math.min(0.05, time - previous)
    previous = time
    shownAt ??= time

    const { context, width, height } = prepareCanvas(canvas)
    const ink = context.fillStyle
    const accent = getComputedStyle(canvas).getPropertyValue('--pf-accent')
    const radius = Math.max(1.25, Math.min(width / 480, 1.9))
    // Dots drift while they change shape, then lock on so moving parts stay crisp.
    const lock = Math.max(0, time - shownAt - SETTLE_SECONDS) * 60

    dots.forEach((dot, i) => {
      const target = dotShapes[shape](i, time, { width, height, turn })
      const follow = still ? 1 : 1 - Math.exp(-elapsed * (dot.speed + lock))
      dot.x += (target.x - dot.x) * follow
      dot.y += (target.y - dot.y) * follow
      context.fillStyle = target.hot ? accent : ink
      context.globalAlpha = Math.max(0.22, Math.min(1, (target.hot ? 0.9 : 0.62) + target.depth * 0.3))
      context.beginPath()
      context.arc(dot.x * width, dot.y * height, radius * (target.hot ? 1.2 : 1) * (1 + target.depth * 0.15), 0, Math.PI * 2)
      context.fill()
    })
    context.globalAlpha = 1
  }

  frame = requestAnimationFrame(paint)
  return {
    show(next) {
      shape = next
      shownAt = null
    },
    turnBy(angle) {
      turn += angle
    },
    stop: () => cancelAnimationFrame(frame),
  }
}
