import { HashRouter, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import PortfolioSite from './components/PortfolioSite'
import CaseStudyPage from './components/CaseStudyPage'
import './index.css'
import './site.css'

function App() {
  return (
    <ThemeProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<PortfolioSite />} />
          <Route path="/work/:slug" element={<CaseStudyPage />} />
          <Route path="*" element={<PortfolioSite />} />
        </Routes>
      </HashRouter>
    </ThemeProvider>
  )
}

export default App
