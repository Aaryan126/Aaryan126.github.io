// @vitest-environment jsdom
import { act, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../App'

let root
let container
let prefersDark

const theme = () => document.documentElement.dataset.theme
const clickToggle = () => act(async () => container.querySelector('.pf-icon-button').click())
const mount = async () => {
  container = document.createElement('div')
  document.body.append(container)
  root = createRoot(container)
  await act(async () => root.render(<StrictMode><App /></StrictMode>))
}
const unmount = async () => {
  await act(async () => root.unmount())
  container.remove()
}

beforeEach(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true
  prefersDark = false
  localStorage.clear()
  window.location.hash = '#/'
  vi.stubGlobal('matchMedia', (query) => ({
    matches: query.includes('prefers-color-scheme') && prefersDark,
    addListener() {}, removeListener() {},
    addEventListener() {}, removeEventListener() {},
  }))
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
})

afterEach(async () => {
  await unmount()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('theme', () => {
  it('follows the system until the visitor chooses, then remembers the choice', async () => {
    prefersDark = true
    await mount()
    expect(theme()).toBe('dark')
    expect(localStorage.length).toBe(0)
    await clickToggle()
    expect(theme()).toBe('light')
    await unmount()
    await mount()
    expect(theme()).toBe('light')
  })

  it('keeps the theme when opening a case study', async () => {
    await mount()
    await clickToggle()
    await act(async () => {
      container.querySelector('a[href="#/work/boldr-signaldesk"]').click()
      await new Promise((resolve) => setTimeout(resolve, 50))
    })
    expect(container.querySelector('.pf-case')).not.toBeNull()
    expect(theme()).toBe('dark')
  })

  it('works when storage is blocked', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('Blocked') })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Blocked') })
    await mount()
    await clickToggle()
    expect(theme()).toBe('dark')
  })
})
