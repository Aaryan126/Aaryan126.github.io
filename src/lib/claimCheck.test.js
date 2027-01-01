import { describe, expect, it } from 'vitest'
import { checkClaim } from './claimCheck'

describe('claim checker', () => {
  it.each([
    'has shipped AI to production',
    'knows Docker',
    'builds RAG pipelines',
    'won a hackathon',
    'won 3 hackathons',
    'worked at Univers',
    'works at BuilderLab',
    'has an AWS certificate',
    'speaks French',
    'studies at NUS',
    'graduated from NTU',
  ])('supports "%s" and cites a line', (claim) => {
    const result = checkClaim(claim)
    expect(result.verdict).toBe('supported')
    expect(result.match.text).toBeTruthy()
  })

  it.each([
    'worked at Google',
    'won 10 hackathons',
    'won ten hackathons',
    'has 10 years of experience',
    'knows Rust',
    'has a PhD',
    'graduated from MIT',
  ])('rejects "%s"', (claim) => {
    expect(checkClaim(claim).verdict).toBe('unsupported')
  })

  it('declines negative and empty claims', () => {
    expect(checkClaim('has never won anything').verdict).toBe('unclear')
    expect(checkClaim("doesn't know Python").verdict).toBe('unclear')
    expect(checkClaim('  ').verdict).toBe('unclear')
  })
})
