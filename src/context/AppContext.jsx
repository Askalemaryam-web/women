import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { languageOptions, translate } from '../i18n.js'

const AppContext = createContext(null)
const supportedLanguages = new Set(languageOptions.map(({ code }) => code))

function getStoredLanguage() {
  const storedLanguage = localStorage.getItem('safeher-language')
  return supportedLanguages.has(storedLanguage) ? storedLanguage : 'en'
}

export function AppProvider({ children }) {
  const [language, setLanguage] = useState(getStoredLanguage)
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('safeher-user') || 'null'))
  const [theme, setTheme] = useState(() => localStorage.getItem('safeher-theme') === 'warm' ? 'warm' : 'light')
  const [notice, setNotice] = useState('')
  const [savedItems, setSavedItems] = useState(() => JSON.parse(localStorage.getItem('safeher-saved') || '[]'))

  useEffect(() => {
    localStorage.setItem('safeher-language', language)
    document.documentElement.lang = language
    const direction = languageOptions.find((option) => option.code === language)?.dir || 'ltr'
    document.documentElement.dir = direction
    document.documentElement.classList.toggle('ethiopic-font', ['am', 'ti', 'gur'].includes(language))
    document.documentElement.classList.toggle('arabic-font', language === 'ar')
    document.documentElement.classList.toggle('rtl-layout', direction === 'rtl')
  }, [language])
  useEffect(() => { localStorage.setItem('safeher-theme', theme); document.documentElement.dataset.theme = theme }, [theme])
  useEffect(() => { if (user) localStorage.setItem('safeher-user', JSON.stringify(user)); else localStorage.removeItem('safeher-user') }, [user])
  useEffect(() => { localStorage.setItem('safeher-saved', JSON.stringify(savedItems)) }, [savedItems])
  useEffect(() => { if (!notice) return undefined; const timer = window.setTimeout(() => setNotice(''), 2800); return () => window.clearTimeout(timer) }, [notice])

  function toggleSavedItem(item) {
    setSavedItems((current) => current.includes(item) ? current.filter((saved) => saved !== item) : [...current, item])
    setNotice(savedItems.includes(item) ? 'Removed from your saved list.' : 'Saved to your profile')
  }

  const value = useMemo(() => ({ language, setLanguage, t: (key, values) => translate(language, key, values), user, setUser, theme, setTheme, notice, setNotice, savedItems, toggleSavedItem }), [language, user, theme, notice, savedItems])
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useApp = () => useContext(AppContext)