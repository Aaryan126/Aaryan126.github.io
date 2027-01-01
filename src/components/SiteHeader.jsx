import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { claims } from '../data/portfolio'
import { useTheme } from '../context/useTheme'
import SignatureMark from './SignatureMark'

const SECTIONS = [...claims.map(({ id, nav }) => ({ id, nav })), { id: 'next', nav: 'Next' }]

function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()
  const label = `Switch to ${isDark ? 'light' : 'dark'} theme`

  return (
    <button type="button" className="pf-icon-button" onClick={toggleTheme} aria-label={label} title={label}>
      <span aria-hidden="true">◐</span>
    </button>
  )
}

function useCurrentSection(pathname) {
  const [current, setCurrent] = useState(null)

  useEffect(() => {
    if (pathname !== '/' || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
      setCurrent((previous) => {
        if (isIntersecting) return target.id
        return previous === target.id ? null : previous
      })
    }), { rootMargin: '-45% 0px -50% 0px' })
    SECTIONS.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [pathname])

  return current
}

export default function SiteHeader({ onDesktopMode }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const current = useCurrentSection(pathname)

  const goToSection = (id) => {
    if (pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    navigate(`/?section=${id}`)
  }

  return (
    <header className="pf-header">
      <div className="pf-shell pf-header__inner">
        <Link to="/" className="pf-mark" aria-label="Aaryan Kandiah home">
          <SignatureMark />
          <span>Aaryan Kandiah</span>
        </Link>
        <nav className="pf-nav" aria-label="Primary navigation">
          {SECTIONS.map(({ id, nav }) => (
            <button key={id} type="button" aria-current={id === current ? 'true' : undefined} onClick={() => goToSection(id)}>{nav}</button>
          ))}
        </nav>
        {onDesktopMode && <button type="button" className="pf-os-button" onClick={onDesktopMode}>AaryanOS</button>}
        <ThemeToggle />
      </div>
    </header>
  )
}
