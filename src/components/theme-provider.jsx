import { useEffect, useState } from 'react'
import { THEME_STORAGE_KEY, ThemeContext } from '@/hooks/use-theme'

const systemQuery = '(prefers-color-scheme: dark)'

function readStoredTheme() {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY)
    return stored === 'light' || stored === 'dark' ? stored : null
  } catch {
    return null
  }
}

function getInitialTheme() {
  return readStoredTheme() ?? (window.matchMedia(systemQuery).matches ? 'dark' : 'light')
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(getInitialTheme)

  // Apply the theme to <html> so the `.dark` variables in index.css take effect.
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  // Until the visitor picks a theme, follow the OS setting live.
  useEffect(() => {
    const media = window.matchMedia(systemQuery)
    const onChange = (event) => {
      if (!readStoredTheme()) setThemeState(event.matches ? 'dark' : 'light')
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const setTheme = (next) => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Storage blocked (e.g. private mode): the theme still works for this visit.
    }
    setThemeState(next)
  }

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark')

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
