const FEED_WIDTH = 240
const SPIKE_X = 180
const ALERT_LEVEL = 42

// Repeats every FEED_WIDTH, so the feed can scroll forever without a seam.
const feedHeight = (x) => {
  const turn = (x / FEED_WIDTH) * Math.PI * 2
  const spike = 62 * Math.exp(-((((x % FEED_WIDTH) - SPIKE_X) / 7) ** 2))
  return 86 - 5 * Math.sin(turn * 3) - 3 * Math.sin(turn * 7 + 1) - 2 * Math.sin(turn * 13) - spike
}
const FEED = Array.from({ length: FEED_WIDTH + 1 }, (_, i) => `${i * 2},${feedHeight(i * 2).toFixed(1)}`).join(' ')

function SensorFeed() {
  return (
    <>
      <path className="pf-job__faint" strokeDasharray="4 5" d={`M0 ${ALERT_LEVEL}H${FEED_WIDTH}`} />
      <g className="pf-job__feed">
        <polyline points={FEED} />
        <g className="pf-job__alert">
          <circle cx={SPIKE_X} cy={feedHeight(SPIKE_X)} r="5" />
          <text x={SPIKE_X + 11} y={feedHeight(SPIKE_X) + 4}>Alert</text>
        </g>
      </g>
    </>
  )
}

const TRACES = [
  'M96 48H70L50 28H24',
  'M96 60H24',
  'M96 72H70L50 92H24',
  'M144 48H170L190 28H216',
  'M144 60H216',
  'M144 72H170L190 92H216',
]
const PADS = [24, 216].flatMap((x) => [28, 60, 92].map((y) => ({ x, y })))

function CircuitBoard() {
  return (
    <>
      {TRACES.map((d) => <path key={d} className="pf-job__faint" strokeDasharray="3 4" d={d} />)}
      {TRACES.map((d, i) => <path key={d} className="pf-job__trace" pathLength="1" d={d} style={{ animationDelay: `${i * 450}ms` }} />)}
      {PADS.map(({ x, y }) => <circle key={`${x}-${y}`} className="pf-job__solid" cx={x} cy={y} r="5" />)}
      <rect className="pf-job__solid" x="96" y="36" width="48" height="48" rx="5" />
    </>
  )
}

const CODE_LINES = [
  { indent: 0, width: 110 },
  { indent: 16, width: 142 },
  { indent: 16, width: 84 },
  { indent: 32, width: 128, isRisky: true },
  { indent: 16, width: 64 },
  { indent: 0, width: 36 },
]

function CodeScanner() {
  return (
    <>
      {CODE_LINES.map(({ indent, width, isRisky }, i) => (
        <rect key={i} className={isRisky ? 'pf-job__risk' : 'pf-job__code'} x={28 + indent} y={17 + i * 15} width={width} height="7" rx="3.5" />
      ))}
      <path className="pf-job__scan" d="M16 12H224" />
    </>
  )
}

const FIGURES = { circuit: CircuitBoard, feed: SensorFeed, scanner: CodeScanner }

export default function JobFigure({ name }) {
  const Content = FIGURES[name]
  return <svg className="pf-job" viewBox="0 0 240 120" aria-hidden="true"><Content /></svg>
}
