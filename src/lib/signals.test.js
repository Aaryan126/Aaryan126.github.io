import { describe, expect, it } from 'vitest'
import { readProgress } from './signals'

describe('claim signal', () => {
  it('starts noisy on the first proof', () => {
    const { current, noise } = readProgress([900, 1500, 2100], 2700, 900)
    expect(current).toBe(0)
    expect(noise).toBe(1)
  })

  it('follows the proof being read and clears as the claim scrolls past', () => {
    const middle = readProgress([-300, 300, 900], 1500, 900)
    expect(middle.current).toBe(1)
    expect(middle.noise).toBeGreaterThan(0)
    expect(middle.noise).toBeLessThan(1)
    expect(readProgress([-900, -300, 300], 900, 900)).toEqual({ current: 2, noise: 0 })
  })
})
