// A tile cut from the noise between sections, with one peak tall enough to hint at an A.
// public/favicon.svg and public/favicon.png show the same mark.
const NOISE = 'M0 46L4 40L7 42L10 50L14 47L18 49L21 36L24 33L26 35L29 18L32 11L35 17L37 31L40 29L43 34L46 47L50 43L53 45L56 38L59 41L64 50A14 14 0 0 1 50 64H14A14 14 0 0 1 0 50Z'

export default function SignatureMark() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#c3cffb" />
      <path d={NOISE} fill="#1f3fe0" />
    </svg>
  )
}
