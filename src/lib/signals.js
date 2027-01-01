// Paints every canvas[data-signal] on the page from one animation loop.
const RESTING_HEIGHT = 0.42

const hash = (n) => {
  const s = Math.sin(n * 127.1) * 43758.5453
  return s - Math.floor(s)
}

const smoothNoise = (x) => {
  const i = Math.floor(x)
  const f = x - i
  const u = f * f * (3 - 2 * f)
  return hash(i) * (1 - u) + hash(i + 1) * u - 0.5
}

const noiseAt = (x, time) => smoothNoise(x + time * 1.4) * 0.55 + smoothNoise(x * 2.2 - time * 2) * 0.45

const plateau = (x, center) => Math.exp(-((Math.max(0, Math.abs(x - center) - 0.035) / 0.05) ** 2))

// Which proof is being read, and how much noise is left before the claim is clear.
export function readProgress(proofTops, claimBottom, viewportHeight) {
  const current = Math.max(0, proofTops.filter((top) => top < viewportHeight / 2).length - 1)
  const read = (viewportHeight - proofTops[0]) / (claimBottom - proofTops[0])
  return { current, noise: (1 - Math.min(1, Math.max(0, read))) ** 1.3 }
}

function prepare(canvas) {
  const width = canvas.clientWidth
  const height = canvas.clientHeight
  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  const pixelWidth = Math.round(width * ratio)
  const pixelHeight = Math.round(height * ratio)
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth
    canvas.height = pixelHeight
  }
  const context = canvas.getContext('2d')
  context.setTransform(ratio, 0, 0, ratio, 0, 0)
  context.clearRect(0, 0, width, height)
  context.fillStyle = getComputedStyle(canvas).color
  return { context, width, height }
}

function fillSignal({ context, width, height }, step, yAt) {
  const samples = Math.round(width / step)
  context.beginPath()
  context.moveTo(0, height)
  for (let i = 0; i <= samples; i++) context.lineTo((i / samples) * width, yAt(i / samples))
  context.lineTo(width, height)
  context.fill()
}

function drawEdge(canvas, time) {
  const surface = prepare(canvas)
  const offset = Number(canvas.dataset.seed) * 30
  fillSignal(surface, 3, (x) => surface.height * (0.55 - noiseAt((x * surface.width) / 13 + offset, time) * 0.8))
}

function drawClaim(canvas, time, lifts, still) {
  const claim = canvas.closest('[data-claim]')
  const proofTops = [...claim.querySelectorAll('[data-proof]')].map((proof) => proof.getBoundingClientRect().top)
  const { current, noise } = readProgress(proofTops, claim.getBoundingClientRect().bottom, window.innerHeight)
  claim.querySelectorAll('[data-proof-tab]').forEach((tab, i) => tab.classList.toggle('is-current', i === current))

  const targets = proofTops.map((_, i) => (i === current ? 1 : RESTING_HEIGHT))
  const previous = lifts.get(canvas) ?? targets
  const heights = targets.map((target, i) => previous[i] + (target - previous[i]) * (still ? 1 : 0.12))
  lifts.set(canvas, heights)

  const surface = prepare(canvas)
  fillSignal(surface, 2, (x) => {
    const peak = Math.max(...heights.map((height, i) => height * plateau(x, (i + 0.5) / heights.length)))
    const value = 0.03 + peak * 0.72 + noiseAt(x * 52, time) * (0.04 + noise * 0.5)
    return surface.height * (1 - Math.max(0, value)) - 4
  })
}

export function startSignals({ still }) {
  const lifts = new WeakMap()
  let frame = 0

  const paint = (now) => {
    frame = requestAnimationFrame(paint)
    const time = still ? 3 : now / 1000
    document.querySelectorAll('canvas[data-signal]').forEach((canvas) => {
      const { top, bottom, width } = canvas.getBoundingClientRect()
      if (!width || bottom < 0 || top > window.innerHeight) return
      if (canvas.dataset.signal === 'edge') drawEdge(canvas, time)
      else drawClaim(canvas, time, lifts, still)
    })
  }

  frame = requestAnimationFrame(paint)
  return () => cancelAnimationFrame(frame)
}
