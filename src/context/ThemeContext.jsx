import { useCallback, useLayoutEffect, useState } from 'react'
import { ThemeContext } from './theme-context'

// index.html reads the same key before first paint.
const STORAGE_KEY = 'theme-choice'

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) return saved === 'dark'
    } catch { /* Private browsing can make storage unavailable. */ }
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light')
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light'
  }, [isDark])

  const toggleTheme = useCallback(() => {
    setIsDark(!isDark)
    try {
      localStorage.setItem(STORAGE_KEY, isDark ? 'light' : 'dark')
    } catch { /* The theme still works without persistence. */ }
  }, [isDark])

  return <ThemeContext.Provider value={{ isDark, toggleTheme }}>{children}</ThemeContext.Provider>
}
