// Checks a typed claim against the resume by matching words, weighted so rare
// words count for more. It runs in the browser and never calls a model.
import { evidence } from '../data/evidence'

const IGNORED = new Set(('a an the of in on at to for from with and or by as is was are be been has have had do does did can could '
  + 'he she they i his her their my him them this that it aaryan kandiah knows know used uses use using work works worked working '
  + 'experience experienced some any very good great really also into over who').split(' '))

const SAME_WORD = {
  won: 'win', wins: 'win', winner: 'win', winning: 'win', '1st': 'win', first: 'win',
  competition: 'hackathon', competitions: 'hackathon',
  shipped: 'ship', ships: 'ship', shipping: 'ship', deployed: 'ship', deploy: 'ship', production: 'ship',
  built: 'build', builds: 'build', building: 'build', developed: 'build',
  cutting: 'cut', cuts: 'cut', certificate: 'certifi', certification: 'certifi', certifications: 'certifi',
  master: 'masters', llm: 'llms', agentic: 'agent', ml: 'learning', js: 'javascript', ts: 'typescript', rl: 'reinforcement', k8s: 'kubernetes',
  studied: 'study', studying: 'study', studies: 'study', researching: 'research', researches: 'research',
  two: '2', three: '3', four: '4', five: '5', ten: '10',
}

function normalize(word) {
  if (SAME_WORD[word] || /\d/.test(word) || word.length < 5) return SAME_WORD[word] ?? word
  const base = word.replace(/([^s])s$/, '$1').replace(/(ing|ed|e)$/, '')
  return base.length > 2 ? base : word
}

function readWords(text) {
  const matches = text.toLowerCase().replace(/(\d),(\d)/g, '$1$2').match(/[a-z0-9][a-z0-9.'+]*/g) ?? []
  return matches
    .map((word) => word.replace(/[.'+]+$/, ''))
    .filter((word) => word && !IGNORED.has(word))
    .map((word) => ({ word, key: normalize(word) }))
}

const indexed = evidence.map((entry) => ({
  entry,
  keys: new Set(readWords(`${entry.text} ${entry.source}`).map(({ key }) => key)),
}))

const weigh = (key) => Math.log(1 + indexed.length / (0.5 + indexed.filter(({ keys }) => keys.has(key)).length))

function findCandidates(claim) {
  if (/\b(work(s|ed|ing)?|employed|intern(s|ed)?|job)\b.*\b(at|for)\b/i.test(claim)) {
    return indexed.filter(({ entry }) => entry.kind === 'work')
  }
  if (/\b(degree|graduated|stud(y|ied|ies|ying)|phd)\b/i.test(claim)) {
    return indexed.filter(({ entry }) => entry.kind === 'education')
  }
  return indexed
}

export function checkClaim(claim) {
  if (/\b(not|never|no|without|\w+n['’]t)\b/i.test(claim)) return { verdict: 'unclear', reason: 'negative' }
  const asked = readWords(claim)
  if (!asked.length) return { verdict: 'unclear', reason: 'empty' }

  const total = asked.reduce((sum, { key }) => sum + weigh(key), 0)
  const [best] = findCandidates(claim)
    .map(({ entry, keys }) => ({
      entry,
      keys,
      score: asked.reduce((sum, { key }) => sum + (keys.has(key) ? weigh(key) : 0), 0) / total,
    }))
    .sort((a, b) => b.score - a.score)

  const missing = asked.filter(({ key }) => !best.keys.has(key))
  const hasWrongNumber = missing.some(({ key }) => /\d/.test(key))
  const match = best.score > 0.25 ? best.entry : null
  const verdict = hasWrongNumber || best.score < 0.45 ? 'unsupported' : best.score < 0.8 ? 'partial' : 'supported'
  return { verdict, match, missing: missing.map(({ word }) => word) }
}
