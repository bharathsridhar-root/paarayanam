import { createContext, useContext, useEffect, useState } from 'react'

const LanguageContext = createContext(null)

const SCRIPTS = [
  { key: 'sanskrit', label: 'Sanskrit', short: 'सं' },
  { key: 'tamil', label: 'Tamil', short: 'த' },
  { key: 'english', label: 'English', short: 'En' },
]

export { SCRIPTS }

export function LanguageProvider({ children }) {
  const [script, setScript] = useState(() => localStorage.getItem('paarayanam.script') || 'english')

  useEffect(() => {
    localStorage.setItem('paarayanam.script', script)
  }, [script])

  return <LanguageContext.Provider value={{ script, setScript }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
