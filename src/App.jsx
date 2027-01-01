import { lazy, Suspense, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { HashRouter, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import PortfolioSite from './components/PortfolioSite'
import CaseStudyPage from './components/CaseStudyPage'
import './index.css'
import './site.css'

const DesktopView = lazy(() => import('./components/desktop/DesktopView'))

function App() {
  const [desktopMode, setDesktopMode] = useState(false)
  const [desktopNotice, setDesktopNotice] = useState(false)

  const launchDesktop = () => {
    if (window.innerWidth < 760) {
      setDesktopNotice(true)
      return
    }
    setDesktopMode(true)
  }

  return (
    <ThemeProvider>
      <HashRouter>
        <AnimatePresence mode="wait">
          {desktopMode ? (
            <Suspense key="desktop-fallback" fallback={<div className="pf-loading">Opening AaryanOS…</div>}>
              <DesktopView key="desktop" onExit={() => setDesktopMode(false)} />
            </Suspense>
          ) : (
            <Routes key="site">
              <Route path="/" element={<PortfolioSite onDesktopMode={launchDesktop} />} />
              <Route path="/work/:slug" element={<CaseStudyPage />} />
              <Route path="*" element={<PortfolioSite onDesktopMode={launchDesktop} />} />
            </Routes>
          )}
        </AnimatePresence>
        {desktopNotice && (
          <div className="pf-dialog-backdrop" role="presentation" onMouseDown={() => setDesktopNotice(false)}>
            <div className="pf-dialog" role="dialog" aria-modal="true" aria-labelledby="desktop-dialog-title" onMouseDown={(event) => event.stopPropagation()}>
              <h2 id="desktop-dialog-title">AaryanOS needs a larger screen.</h2>
              <p>It uses draggable windows and a dock. Open it on a tablet or computer; everything about my work is also on this page.</p>
              <button type="button" className="pf-button" onClick={() => setDesktopNotice(false)}>Continue browsing</button>
            </div>
          </div>
        )}
      </HashRouter>
    </ThemeProvider>
  )
}

export default App
