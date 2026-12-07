import { createContext, useContext, useEffect, useState } from 'react'

const LanguageContext = createContext(null)

const SUPPORTED_LANGUAGES = ['lv', 'en', 'ru']

// Latvian is the salon's default audience — English and Russian are opt-in and remembered per
// browser so a returning visitor doesn't have to switch again.
export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      const stored = localStorage.getItem('pontons-lang')
      return SUPPORTED_LANGUAGES.includes(stored) ? stored : 'lv'
    } catch {
      return 'lv'
    }
  })

  useEffect(() => {
    document.documentElement.lang = language
    try {
      localStorage.setItem('pontons-lang', language)
    } catch {
      // ignore (private browsing, storage disabled, etc.)
    }
  }, [language])

  return (
    <LanguageContext.Provider value={{ language, setLanguage, languages: SUPPORTED_LANGUAGES }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider')
  return ctx
}
