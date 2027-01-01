import { describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import { claims, credentials, profile, projects } from './portfolio'

describe('portfolio content', () => {
  it('keeps stable, unique project routes', () => {
    const slugs = projects.map((project) => project.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    expect(slugs).toContain('boldr-signaldesk')
    expect(slugs).toContain('adapt')
    expect(slugs).toContain('alphadrop')
  })

  it('keeps four complete case studies', () => {
    const caseStudies = projects.filter((project) => project.decisions)
    expect(caseStudies.map((project) => project.slug)).toEqual([
      'boldr-signaldesk',
      'trace',
      'adapt',
      'alphadrop',
    ])

    caseStudies.forEach((project) => {
      expect(project.challenge).toBeTruthy()
      expect(project.constraints.length).toBeGreaterThanOrEqual(3)
      expect(project.decisions).toHaveLength(3)
      expect(project.reflection).toBeTruthy()
      expect(project.outcome).toBeTruthy()
    })
  })

  it('preserves the complete portfolio evidence set', () => {
    expect(projects).toHaveLength(8)
    expect(credentials).toHaveLength(7)
    expect(profile.email).toBe('aaryan.kandiah@u.nus.edu')
  })

  it('backs every claim with proofs that link to real projects', () => {
    expect(claims.map(({ id }) => id)).toEqual(['ship', 'trust', 'win', 'study'])
    claims.flatMap(({ proofs }) => proofs).filter(({ project }) => project).forEach(({ project }) => {
      expect(projects.some(({ slug }) => slug === project)).toBe(true)
    })
  })

  it('serves the resume under its download name', () => {
    expect(profile.resumePdf).toBe(`/${profile.resumeFileName}`)
    expect(existsSync(`public${profile.resumePdf}`)).toBe(true)
  })
})
