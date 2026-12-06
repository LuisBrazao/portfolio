import { useCallback, useEffect, useState } from 'react'
import { ui } from '@/data/portfolio'
import { LANGUAGE_STORAGE_KEY, LANGUAGES, LanguageContext } from '@/hooks/use-language'

const htmlLang = { en: 'en', pt: 'pt-PT' }

function getInitialLanguage() {
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY)
    if (LANGUAGES.includes(stored)) return stored
  } catch {
    // Storage blocked: fall back to the browser language.
  }
  return navigator.language?.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLanguage)

  const t = useCallback(
    (value) =>
      value && typeof value === 'object' && !Array.isArray(value)
        ? (value[language] ?? value.en)
        : value,
    [language],
  )

  // Keep <html lang>, the tab title and the meta description in the current language.
  useEffect(() => {
    document.documentElement.lang = htmlLang[language]
    document.title = t(ui.meta.title)
    document.querySelector('meta[name="description"]')?.setAttribute('content', t(ui.meta.description))
  }, [language, t])

  const setLanguage = (next) => {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, next)
    } catch {
      // Storage blocked (e.g. private mode): the language still works for this visit.
    }
    setLanguageState(next)
  }

  const toggleLanguage = () => setLanguage(language === 'en' ? 'pt' : 'en')

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}
