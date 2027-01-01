// Each shape places dot `i` at a given time. Positions are fractions of the canvas.
export const DOT_COUNT = 1700

const FULL_TURN = Math.PI * 2
const CAMERA_TILT = 0.36
const CAMERA_DISTANCE = 5

const range = (count) => Array.from({ length: count }, (_, i) => i)
const closed = (points) => [...points, points[0]]

// Objects are lists of curves. x is length, y is up and z is width.
const line = (points, style = {}) => [{ points, ...style }]

const ring = ([x, y, z], radius, axis, style, steps = 40) => line(range(steps + 1).map((i) => {
  const u = Math.cos((i / steps) * FULL_TURN) * radius
  const v = Math.sin((i / steps) * FULL_TURN) * radius
  if (axis === 'x') return [x, y + u, z + v]
  if (axis === 'y') return [x + u, y, z + v]
  return [x + u, y + v, z]
}), style)

const extrude = (profile, [x, y, z], width, style) => {
  const at = (side) => profile.map(([px, py]) => [x + px, y + py, z + (side * width) / 2])
  const left = at(-1)
  const right = at(1)
  return [
    ...line(closed(left), style),
    ...line(closed(right), style),
    ...left.flatMap((point, i) => line([point, right[i]], style)),
  ]
}

const box = (center, [length, height, width], style) => {
  const x = length / 2
  const y = height / 2
  return extrude([[-x, -y], [x, -y], [x, y], [-x, y]], center, width, style)
}

const HOT = { hot: true }

function wheel(x, y, z) {
  const style = { hot: true, spin: { center: [x, y], axes: [0, 1], speed: -2.4 } }
  const outer = z + Math.sign(z) * 0.09
  const inner = z - Math.sign(z) * 0.09
  const spokes = range(5).flatMap((i) => {
    const angle = (i / 5) * FULL_TURN
    const at = (radius) => [x + Math.cos(angle) * radius, y + Math.sin(angle) * radius, outer]
    return line([at(0.13), at(0.29)], style)
  })
  return [...ring([x, y, inner], 0.29, 'z', style), ...ring([x, y, outer], 0.29, 'z', style), ...ring([x, y, outer], 0.13, 'z', style, 20), ...spokes]
}

function toyCar() {
  const wheelArch = (x) => range(9).map((i) => {
    const angle = Math.PI * (1 - i / 8)
    return [x + Math.cos(angle) * 0.36, -0.38 + Math.sin(angle) * 0.36]
  })
  const body = [
    [-1.25, -0.38], ...wheelArch(-0.72), ...wheelArch(0.72), [1.25, -0.38], [1.28, -0.02],
    [1.12, 0.12], [0.62, 0.2], [0.28, 0.62], [-0.62, 0.62], [-0.95, 0.2], [-1.25, 0.14],
  ]
  return [
    ...extrude(body, [0, 0, 0], 1.06),
    ...[-0.535, 0.535].flatMap((z) => [
      ...line(closed([[0.5, 0.22, z], [0.22, 0.53, z], [-0.1, 0.53, z], [-0.1, 0.22, z]])),
      ...line(closed([[-0.2, 0.22, z], [-0.2, 0.53, z], [-0.56, 0.53, z], [-0.8, 0.22, z]])),
      ...line([[-0.15, 0.2, z], [-0.15, -0.3, z]]),
    ]),
    ...[-0.33, 0.33].flatMap((z) => ring([1.27, 0, z], 0.1, 'x', HOT, 18)),
    ...[-0.72, 0.72].flatMap((x) => [-0.56, 0.56].flatMap((z) => wheel(x, -0.42, z))),
  ]
}

function robot() {
  return [
    ...box([0, 0.86, 0], [0.62, 0.52, 0.8]),
    ...[-0.19, 0.19].flatMap((z) => [...ring([0.32, 0.9, z], 0.1, 'x', HOT, 20), ...ring([0.32, 0.9, z], 0.045, 'x', HOT, 12)]),
    ...line([[0.32, 0.7, -0.17], [0.32, 0.7, 0.17]], HOT),
    ...line([[0, 1.12, 0], [0, 1.34, 0]]),
    ...ring([0, 1.4, 0], 0.06, 'z', HOT, 14),
    ...ring([0, 1.4, 0], 0.06, 'x', HOT, 14),
    ...box([0, 0.08, 0], [0.62, 0.88, 1]),
    ...ring([0.32, 0.18, 0], 0.19, 'x', HOT, 30),
    ...[-0.18, -0.26].flatMap((y) => line([[0.32, y, -0.3], [0.32, y, 0.3]])),
    ...[-1, 1].flatMap((side) => [
      ...box([0, 0.2, side * 0.66], [0.24, 0.52, 0.2]),
      ...box([0.24, -0.1, side * 0.66], [0.62, 0.18, 0.18]),
      ...ring([0.6, -0.1, side * 0.66], 0.13, 'z', {}, 20),
      ...box([0, -0.66, side * 0.27], [0.26, 0.5, 0.26]),
      ...box([0.08, -0.98, side * 0.27], [0.58, 0.14, 0.36]),
    ]),
  ]
}

function drone() {
  const arm = (front, side) => {
    const x = front * 0.92
    const z = side * 0.82
    const blade = { hot: true, spin: { center: [x, z], axes: [0, 2], speed: 7 * front * side } }
    return [
      ...line([[front * 0.34, 0.03, side * 0.22], [x, 0.05, z]]),
      ...line([[front * 0.3, -0.03, side * 0.25], [x, -0.01, z]]),
      ...line([[x, -0.06, z], [x, 0.16, z]]),
      ...ring([x, 0.16, z], 0.5, 'y'),
      ...line([[x - 0.46, 0.16, z], [x + 0.46, 0.16, z]], blade),
      ...line([[x, 0.16, z - 0.46], [x, 0.16, z + 0.46]], blade),
    ]
  }
  return [
    ...box([0, 0, 0], [0.72, 0.24, 0.5]),
    ...box([0, 0.16, 0], [0.44, 0.1, 0.32]),
    ...ring([0.37, -0.02, 0], 0.1, 'x', HOT, 20),
    ...[-1, 1].flatMap((front) => [-1, 1].flatMap((side) => arm(front, side))),
    ...[-0.3, 0.3].flatMap((z) => [
      ...line([[-0.42, -0.46, z], [0.42, -0.46, z]]),
      ...line([[-0.24, -0.12, z * 0.7], [-0.3, -0.46, z]]),
      ...line([[0.24, -0.12, z * 0.7], [0.3, -0.46, z]]),
    ]),
  ]
}

function deskLamp() {
  // A circle around the lamp head's axis, which points down and forward.
  const headRing = (along, radius) => range(37).map((i) => {
    const angle = (i / 36) * FULL_TURN
    const across = Math.cos(angle) * radius
    return [0.42 + 0.57 * along + across * 0.82, 0.98 - 0.82 * along + across * 0.57, Math.sin(angle) * radius]
  })
  const neck = headRing(0.1, 0.13)
  const rim = headRing(0.62, 0.46)
  const ribs = [0, 6, 12, 18, 24, 30]
  return [
    ...ring([-0.45, -1.08, 0], 0.52, 'y'),
    ...ring([-0.45, -0.98, 0], 0.52, 'y'),
    ...ring([-0.45, -0.98, 0], 0.14, 'y', {}, 20),
    ...[-0.05, 0.05].flatMap((z) => line([[-0.45, -0.98, z], [-0.85, 0.1, z], [0.42, 0.98, z]])),
    ...ring([-0.85, 0.1, 0], 0.11, 'z', {}, 22),
    ...ring([0.42, 0.98, 0], 0.1, 'z', {}, 20),
    ...line(neck),
    ...line(rim),
    ...ribs.flatMap((i) => line([neck[i], rim[i]])),
    ...[0.1, 0.16].flatMap((radius) => line(headRing(0.5, radius), HOT)),
    ...ribs.flatMap((i) => {
      const [x, y, z] = rim[i]
      return line([[x + 0.06, y - 0.09, z], [x + 0.3 + (x - 0.77) * 0.35, y - 0.45 + (y - 0.47) * 0.35, z * 1.35]], HOT)
    }),
  ]
}

// Places the same number of dots evenly along an object's curves, whatever its size.
function spreadDots(curves) {
  const segments = curves.flatMap(({ points, hot, spin }) => points.slice(1).map((end, i) => {
    const start = points[i]
    return { start, end, hot, spin, length: Math.hypot(...end.map((value, axis) => value - start[axis])) }
  }))
  const total = segments.reduce((sum, { length }) => sum + length, 0)
  let current = 0
  let passed = 0
  return range(DOT_COUNT).map((i) => {
    const distance = ((i + 0.5) / DOT_COUNT) * total
    while (passed + segments[current].length < distance && current < segments.length - 1) {
      passed += segments[current].length
      current += 1
    }
    const { start, end, hot, spin, length } = segments[current]
    const fraction = (distance - passed) / length
    return { point: start.map((value, axis) => value + (end[axis] - value) * fraction), hot: Boolean(hot), spin }
  })
}

function spinPoint(point, { center, axes: [a, b], speed }, time) {
  const cos = Math.cos(time * speed)
  const sin = Math.sin(time * speed)
  const u = point[a] - center[0]
  const v = point[b] - center[1]
  const spun = [...point]
  spun[a] = center[0] + u * cos - v * sin
  spun[b] = center[1] + u * sin + v * cos
  return spun
}

// `facing` is the angle that shows the object best; it sways gently around it.
function solid(curves, facing) {
  const dots = spreadDots(curves)
  return (i, time, { width, height, turn }) => {
    const { point, hot, spin } = dots[i]
    const [x, y, z] = spin ? spinPoint(point, spin, time) : point
    const angle = facing + turn + Math.sin(time * 0.9) * 0.3
    const across = x * Math.cos(angle) - z * Math.sin(angle)
    const away = x * Math.sin(angle) + z * Math.cos(angle)
    const up = y * Math.cos(CAMERA_TILT) - away * Math.sin(CAMERA_TILT)
    const depth = away * Math.cos(CAMERA_TILT) + y * Math.sin(CAMERA_TILT)
    const scale = (CAMERA_DISTANCE / (CAMERA_DISTANCE - depth)) * Math.min(height * 0.315, width * 0.25)
    return { x: 0.5 + (across * scale) / width, y: 0.52 - (up * scale) / height, hot, depth }
  }
}

function sensorSignal(i, time) {
  const row = i % 5
  const x = i / DOT_COUNT
  const phase = (x + time * 0.05) % 1
  const spike = Math.exp(-(((phase - 0.62) / 0.035) ** 2))
  const wave = 0.05 * Math.sin(phase * Math.PI * 6) + 0.025 * Math.sin(phase * Math.PI * 14)
  return { x, y: 0.78 - row * 0.027 - spike * 0.62 * (1 - row * 0.06) + wave, hot: spike > 0.28, depth: 0 }
}

const CODE_LINES = [
  { indent: 0, length: 0.42 },
  { indent: 0.07, length: 0.62 },
  { indent: 0.07, length: 0.36 },
  { indent: 0.14, length: 0.7, risk: true },
  { indent: 0.14, length: 0.48 },
  { indent: 0.07, length: 0.55 },
  { indent: 0.07, length: 0.3, risk: true },
  { indent: 0, length: 0.24 },
]

function scannedCode(i, time) {
  const row = i % CODE_LINES.length
  const column = Math.floor(i / CODE_LINES.length)
  const { indent, length, risk } = CODE_LINES[row]
  const y = 0.1 + row * 0.11 + (column % 4) * 0.018
  const scan = (time * 0.22) % 1.25
  return {
    x: 0.08 + indent + (column / (DOT_COUNT / CODE_LINES.length)) * length,
    y,
    hot: risk ? scan > y : Math.abs(scan - y) < 0.018,
    depth: 0,
  }
}

export const dotShapes = {
  car: solid(toyCar(), 0.6),
  robot: solid(robot(), 1),
  drone: solid(drone(), 0.6),
  lamp: solid(deskLamp(), 0.25),
  signal: sensorSignal,
  code: scannedCode,
}
