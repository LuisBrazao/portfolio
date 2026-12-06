import { createContext, useContext } from 'react'

export const LANGUAGE_STORAGE_KEY = 'portfolio-language'
export const LANGUAGES = ['en', 'pt']

export const LanguageContext = createContext(null)

// Returns { language, setLanguage, toggleLanguage, t }.
// t(value) picks the current language from a { en, pt } object and passes anything else through,
// so data can mix translated fields with shared ones (names, links, tags).
export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used inside <LanguageProvider>')
  return context
}
