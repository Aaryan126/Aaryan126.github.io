import { useEffect, useState } from 'react'
import { motion as Motion, useReducedMotion } from 'framer-motion'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useTheme } from '../context/useTheme'
import {
  interests,
  credentials,
  experiences,
  profile,
  projects,
  research,
  tools,
} from '../data/portfolio'

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}

function ActionArrow({ diagonal = false }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={diagonal ? 'M7 17 17 7M7 7h10v10' : 'M5 12h14m-6-6 6 6-6 6'}
        stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ThemeToggle() {
  const { isDark, shutterOpen, setShutterOpen } = useTheme()

  return (
    <button
      type="button"
      className="pf-icon-button"
      onClick={() => setShutterOpen(!shutterOpen)}
      aria-label={shutterOpen ? 'Close theme shutter' : 'Open light and dark theme shutter'}
      aria-expanded={shutterOpen}
      aria-controls="theme-shutter"
      title="Drag between light and dark"
    >
      <span aria-hidden="true">{isDark ? '☼' : '◐'}</span>
    </button>
  )
}

export function SiteHeader({ onDesktopMode, compact = false }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const goToSection = (id) => {
    setMenuOpen(false)
    if (location.pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    navigate(`/?section=${id}`)
  }

  return (
    <header className={`pf-header ${compact ? 'pf-header--compact' : ''}`}>
      <div className="pf-header__inner">
        <Link to="/" className="pf-mark" aria-label="Aaryan Kandiah home" onClick={() => setMenuOpen(false)}>
          <span>AK</span>
        </Link>

        <button
          type="button"
          className="pf-menu-trigger"
          onClick={() => setMenuOpen((value) => !value)}
          aria-expanded={menuOpen}
          aria-controls="portfolio-navigation"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        <nav id="portfolio-navigation" className={`pf-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
          <button type="button" onClick={() => goToSection('work')}>Work</button>
          <button type="button" onClick={() => goToSection('experience')}>Experience</button>
          <button type="button" onClick={() => goToSection('about')}>About</button>
          <button type="button" onClick={() => goToSection('playground')}>Playground</button>
          <button type="button" onClick={() => goToSection('contact')}>Contact</button>
        </nav>

        <div className="pf-header__actions">
          <ThemeToggle />
          {onDesktopMode && (
            <button type="button" className="pf-playground-button" onClick={onDesktopMode}>
              AaryanOS
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

const MotionLink = Motion.create(Link)

function FeaturedProject({ project, index }) {
  const reducedMotion = useReducedMotion()
  const reveal = !reducedMotion && typeof IntersectionObserver !== 'undefined'

  return (
    <Motion.article
      className="pf-featured-card"
      initial={reveal ? { opacity: 0, y: 24 } : false}
      whileInView={reveal ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <MotionLink
        to={`/work/${project.slug}`}
        className="pf-featured-card__link"
        aria-label={`Read ${project.title} case study`}
        whileHover={reducedMotion ? undefined : { y: -3 }}
        whileTap={reducedMotion ? undefined : { scale: 0.995 }}
        transition={{ type: 'spring', stiffness: 280, damping: 28 }}
      >
        <div className="pf-featured-card__media">
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
        <div className="pf-featured-card__body">
          <div className="pf-featured-card__meta">
            <p className="pf-kicker">{project.kicker}</p>
            <span className="pf-mono">{project.year}</span>
          </div>
          <h3>{project.title}</h3>
          <p className="pf-featured-card__subtitle">{project.subtitle}</p>
          <p className="pf-featured-card__summary">{project.summary}</p>
          <ul className="pf-featured-card__tech" aria-label="Selected technologies">
            {project.tech.slice(0, 3).map((tech) => <li key={tech}>{tech}</li>)}
          </ul>
          <div className="pf-featured-card__footer">
            <p className="pf-featured-card__outcome">{project.outcome}</p>
            <span className="pf-featured-card__cta">Case study <ActionArrow diagonal /></span>
          </div>
        </div>
      </MotionLink>
    </Motion.article>
  )
}

function SectionHeading({ eyebrow, title, copy }) {
  return (
    <div className="pf-section-heading">
      <p className="pf-section-index">{eyebrow}</p>
      <div>
        <h2>{title}</h2>
        {copy && <p>{copy}</p>}
      </div>
    </div>
  )
}

function ExperienceRow({ entry }) {
  return (
    <article className="pf-experience-row">
      <p className="pf-mono">{entry.period}</p>
      <div>
        <h3>{entry.title}</h3>
        <p className="pf-experience-row__company">{entry.company} · {entry.location}</p>
        <p>{entry.summary}</p>
        {entry.highlights && (
          <ul className="pf-experience-row__highlights">
            {entry.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
        )}
        <div className="pf-chip-list">
          {entry.skills.map((skill) => <span key={skill}>{skill}</span>)}
        </div>
      </div>
    </article>
  )
}

export default function PortfolioSite({ onDesktopMode }) {
  const location = useLocation()
  const featured = projects.filter((project) => project.featured)
  const archive = projects.filter((project) => !project.featured)

  useEffect(() => {
    const query = new URLSearchParams(location.search)
    const section = query.get('section')
    if (!section) return
    const frame = requestAnimationFrame(() => {
      document.getElementById(section)?.scrollIntoView({ block: 'start' })
    })
    return () => cancelAnimationFrame(frame)
  }, [location.search])

  return (
    <div className="pf-site">
      <SiteHeader onDesktopMode={onDesktopMode} />

      <main>
        <section className="pf-hero" aria-labelledby="hero-title">
          <div className="pf-hero__grid" aria-hidden="true" />
          <div className="pf-shell pf-hero__inner">
            <p className="pf-eyebrow">{profile.eyebrow} · {profile.availability}</p>
            <h1 id="hero-title">{profile.headline}</h1>
            <div className="pf-hero__footer">
              <p>{profile.introduction}</p>
              <div className="pf-hero__actions">
                <button type="button" className="pf-primary-link" onClick={() => goTo('work')}>
                  <span>View selected work</span> <ActionArrow />
                </button>
                <a className="pf-secondary-link" href={profile.resumePdf} download={profile.resumeFileName}>
                  <span>Resume</span> <ActionArrow diagonal />
                </a>
                <button type="button" className="pf-secondary-link" onClick={onDesktopMode}>
                  <span>Explore AaryanOS</span> <ActionArrow diagonal />
                </button>
              </div>
            </div>
          </div>
          <div className="pf-hero__marquee" aria-hidden="true">
            <span>AI engineering</span><i />
            <span>Responsible AI</span><i />
            <span>Full-stack development</span><i />
            <span>Customer problem solving</span>
          </div>
        </section>

        <section id="work" className="pf-section pf-work">
          <div className="pf-shell">
            <SectionHeading
              eyebrow="01 / Selected work"
              title="AI systems built around real problems and constraints."
              copy="Three projects spanning AI orchestration, full-stack development, and on-device inference, from problem definition to working software."
            />
            <div className="pf-featured-list">
              {featured.map((project, index) => (
                <FeaturedProject key={project.slug} project={project} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section className="pf-section pf-principles">
          <div className="pf-shell">
            <SectionHeading eyebrow="02 / Interests" title="What I’m interested in exploring." />
            <div className="pf-principles__grid">
              {interests.map((interest) => (
                <article key={interest.number} className="pf-principle">
                  <span>{interest.number}</span>
                  <h3>{interest.title}</h3>
                  <p>{interest.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="pf-section pf-evidence">
          <div className="pf-shell">
            <SectionHeading
              eyebrow="03 / Experience"
              title="Software built for real users."
              copy="Professional experience, research, and measurable outcomes under real-world constraints."
            />
            <div className="pf-evidence__layout">
              <div className="pf-experience-list">
                {experiences.map((experience) => (
                  <ExperienceRow key={`${experience.company}-${experience.period}`} entry={experience} />
                ))}
                <ExperienceRow entry={research} />
              </div>
              <aside className="pf-recognition" aria-label="Recognition and education">
                <div className="pf-recognition__metric">
                  <strong>3×</strong>
                  <span>hackathon winner: two 1st places and a 1st runner-up</span>
                </div>
                <div className="pf-recognition__metric">
                  <strong>200+</strong>
                  <span>AlphaDrop users</span>
                </div>
                <div className="pf-recognition__education">
                  <p className="pf-kicker">Education</p>
                  <h3>National University of Singapore</h3>
                  <p>Master of Computing (Artificial Intelligence) · Aug 2026 to Dec 2027 (expected)</p>
                  <h3>Nanyang Technological University</h3>
                  <p>B.Eng Electrical & Electronic Engineering · Honours (Distinction) · Aug 2022 to Dec 2025</p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className="pf-section pf-archive">
          <div className="pf-shell">
            <SectionHeading eyebrow="04 / Archive" title="More systems, studies, and experiments." />
            <div className="pf-archive__head pf-mono" aria-hidden="true">
              <span>Project</span><span>Focus</span><span>Outcome</span><span>Year</span>
            </div>
            <div className="pf-archive__list">
              {archive.map((project) => (
                <a key={project.slug} className="pf-archive-row" href={project.link} target="_blank" rel="noreferrer">
                  <strong>{project.title}</strong>
                  <span>{project.kicker}</span>
                  <span>{project.outcome}</span>
                  <span className="pf-mono">{project.year} <Arrow diagonal /></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="pf-section pf-about">
          <div className="pf-shell pf-about__layout">
            <div>
              <p className="pf-section-index">05 / About</p>
              <h2>I connect AI systems, software, and the people who need them.</h2>
            </div>
            <div className="pf-about__copy">
              <p>
                I’m Aaryan, an AI engineer in Singapore and a Master of Computing (AI) student at NUS. My background spans agentic systems, computer vision, data products, and production software.
              </p>
              <p>
                I’m looking for a 2027 internship or a full-time opportunity in AI engineering, software engineering, or forward-deployed engineering: working with users to understand a problem, integrate the right systems, and carry a solution through delivery.
              </p>
              <div className="pf-tools" aria-label="Capabilities and tools">
                {tools.map((tool) => <span key={tool}>{tool}</span>)}
              </div>
              <details className="pf-credentials">
                <summary>View seven certifications <span aria-hidden="true">+</span></summary>
                <ul>{credentials.map((credential) => <li key={credential}>{credential}</li>)}</ul>
              </details>
            </div>
          </div>
        </section>

        <section id="playground" className="pf-section pf-playground">
          <div className="pf-shell pf-playground__card">
            <div className="pf-playground__chrome" aria-hidden="true">
              <span /><span /><span />
            </div>
            <div className="pf-playground__content">
              <p className="pf-kicker">Interactive playground · desktop recommended</p>
              <h2>AaryanOS</h2>
              <p>
                The same portfolio reimagined as a working desktop with Finder, Notes, Terminal, Mail, Safari, Preview, draggable windows, and small details waiting to be discovered.
              </p>
              <button type="button" className="pf-primary-link" onClick={onDesktopMode}>
                Launch the playground <Arrow diagonal />
              </button>
            </div>
            <div className="pf-playground__terminal" aria-hidden="true">
              <p><span>aaryan@portfolio</span> ~ % whoami</p>
              <p>AI engineer · software builder</p>
              <p><span>aaryan@portfolio</span> ~ % open work</p>
              <p className="pf-terminal-cursor">█</p>
            </div>
          </div>
        </section>

        <section id="contact" className="pf-contact">
          <div className="pf-shell">
            <p className="pf-eyebrow">{profile.availability}</p>
            <h2>Building AI that needs to work in the real world?</h2>
            <a className="pf-contact__email" href={`mailto:${profile.email}`}>
              {profile.email} <Arrow diagonal />
            </a>
            <div className="pf-contact__footer">
              <p>Based in {profile.location}</p>
              <div>
                <a href={profile.github} target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a>
                <a href={profile.resumePdf} download={profile.resumeFileName}>Resume <Arrow diagonal /></a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

function goTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
