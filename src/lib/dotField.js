import { DOT_COUNT, dotShapes } from './dotShapes'
import { prepareCanvas } from './canvas'

const SETTLE_SECONDS = 0.6

// How far around the cursor dots break away on a wide canvas, and the spring that pulls them back.
const BURST_RADIUS = 55
const BURST_FULL_WIDTH = 600
const PULL = 26
const DRAG = 7

const createDots = () => Array.from({ length: DOT_COUNT }, () => ({
  x: Math.random(),
  y: Math.random(),
  speed: 5 + Math.random() * 7,
  offsetX: 0,
  offsetY: 0,
  velocityX: 0,
  velocityY: 0,
}))

function distanceToPath(x, y, { from, to }) {
  const pathX = to.x - from.x
  const pathY = to.y - from.y
  const along = ((x - from.x) * pathX + (y - from.y) * pathY) / (pathX ** 2 + pathY ** 2 || 1)
  const nearest = Math.max(0, Math.min(1, along))
  return Math.hypot(x - from.x - pathX * nearest, y - from.y - pathY * nearest)
}

function burst(dot, scale) {
  const angle = Math.random() * Math.PI * 2
  const force = (250 + Math.random() * 650) * scale
  dot.velocityX = Math.cos(angle) * force
  dot.velocityY = Math.sin(angle) * force
}

function springBack(dot, elapsed) {
  dot.velocityX -= (dot.offsetX * PULL + dot.velocityX * DRAG) * elapsed
  dot.velocityY -= (dot.offsetY * PULL + dot.velocityY * DRAG) * elapsed
  dot.offsetX += dot.velocityX * elapsed
  dot.offsetY += dot.velocityY * elapsed
}

// Draws one field of dots that flows into whichever shape is shown and scatters under the cursor.
export function startDotField(canvas, { still }) {
  const dots = createDots()
  let shape = null
  let shownAt = null
  let cursor = null
  let sweep = null
  let previous = 0
  let frame = 0

  const followCursor = (event) => {
    const to = { x: event.offsetX, y: event.offsetY }
    sweep = { from: sweep?.from ?? cursor ?? to, to }
    cursor = to
  }
  const forgetCursor = () => {
    cursor = null
  }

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

    const burstScale = Math.min(1, width / BURST_FULL_WIDTH)

    dots.forEach((dot, i) => {
      const target = dotShapes[shape](i, time, { width, height })
      const follow = still ? 1 : 1 - Math.exp(-elapsed * (dot.speed + lock))
      dot.x += (target.x - dot.x) * follow
      dot.y += (target.y - dot.y) * follow
      const x = dot.x * width
      const y = dot.y * height
      if (!still) {
        // Dots already in flight are left alone, so a slow sweep doesn't hold them in place.
        const isResting = Math.hypot(dot.offsetX, dot.offsetY) < 6
        if (sweep && isResting && distanceToPath(x, y, sweep) < BURST_RADIUS * burstScale) burst(dot, burstScale)
        springBack(dot, elapsed)
      }
      context.fillStyle = target.hot ? accent : ink
      context.globalAlpha = Math.max(0.22, Math.min(1, (target.hot ? 0.9 : 0.62) + target.depth * 0.3))
      context.beginPath()
      context.arc(x + dot.offsetX, y + dot.offsetY, radius * (target.hot ? 1.2 : 1) * (1 + target.depth * 0.15), 0, Math.PI * 2)
      context.fill()
    })
    context.globalAlpha = 1
    sweep = null
  }

  canvas.addEventListener('pointerdown', followCursor)
  canvas.addEventListener('pointermove', followCursor)
  canvas.addEventListener('pointerleave', forgetCursor)
  frame = requestAnimationFrame(paint)
  return {
    show(next) {
      shape = next
      shownAt = null
    },
    stop() {
      cancelAnimationFrame(frame)
      canvas.removeEventListener('pointerdown', followCursor)
      canvas.removeEventListener('pointermove', followCursor)
      canvas.removeEventListener('pointerleave', forgetCursor)
    },
  }
}
