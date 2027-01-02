import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// How long the logo's peak takes to rise in index.html, so quick loads still show it once.
const PEAK_RISE_MS = 800

// Dismiss loader after React render + fonts are ready
function dismissLoader() {
  const loader = document.getElementById('loader')
  if (!loader) return

  const finish = () => {
    loader.remove()
    document.documentElement.classList.remove('no-transition')
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    finish()
    return
  }

  const shownFor = performance.now() - Number(loader.dataset.start)
  window.setTimeout(() => {
    loader.classList.add('fade-out')
    window.setTimeout(finish, 500)
  }, Math.max(0, PEAK_RISE_MS - shownFor))
}

// Wait for fonts to finish loading, then dismiss
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(dismissLoader)
} else {
  // Fallback for browsers without document.fonts
  window.addEventListener('load', dismissLoader)
}
