import { describe, expect, it } from 'vitest'
import { experience } from '../data/portfolio'
import { DOT_COUNT, dotShapes } from './dotShapes'

const SIZES = [{ width: 700, height: 500 }, { width: 358, height: 320 }]

describe('dotShapes', () => {
  it.each(Object.entries(dotShapes))('keeps every dot of %s inside the canvas', (_, place) => {
    const outside = SIZES.flatMap((size) => [0, 1.7, 3.5, 5.2].flatMap((time) => (
      Array.from({ length: DOT_COUNT }, (_, i) => place(i, time, { ...size, turn: 0 }))
        .filter(({ x, y }) => !(x >= 0 && x <= 1 && y >= 0 && y <= 1))
    )))
    expect(outside).toEqual([])
  })

  it('has a shape for every picture in the work experience section', () => {
    const used = experience.flatMap(({ pictures }) => pictures.map(({ shape }) => shape))
    expect(used.filter((shape) => !dotShapes[shape])).toEqual([])
  })
})
