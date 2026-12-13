import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { translate } from '../i18n.js'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem('safeher-language') || 'en')
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('safeher-user') || 'null'))
  const [theme, setTheme] = useState(() => localStorage.getItem('safeher-theme') === 'warm' ? 'warm' : 'light')
  const [notice, setNotice] = useState('')
  const [savedItems, setSavedItems] = useState(() => JSON.parse(localStorage.getItem('safeher-saved') || '[]'))

  useEffect(() => {
    localStorage.setItem('safeher-language', language)
    document.documentElement.lang = language
    document.documentElement.dir = 'ltr'
    document.documentElement.classList.toggle('ethiopic-font', language === 'am')
  }, [language])
  useEffect(() => { localStorage.setItem('safeher-theme', theme); document.documentElement.dataset.theme = theme }, [theme])
  useEffect(() => { if (user) localStorage.setItem('safeher-user', JSON.stringify(user)); else localStorage.removeItem('safeher-user') }, [user])
  useEffect(() => { localStorage.setItem('safeher-saved', JSON.stringify(savedItems)) }, [savedItems])
  useEffect(() => { if (!notice) return undefined; const timer = window.setTimeout(() => setNotice(''), 2800); return () => window.clearTimeout(timer) }, [notice])

  function toggleSavedItem(item) {
    setSavedItems((current) => current.includes(item) ? current.filter((saved) => saved !== item) : [...current, item])
    setNotice(savedItems.includes(item) ? 'Removed from your saved list.' : 'Saved to your profile')
  }

  const value = useMemo(() => ({ language, setLanguage, t: (key) => translate(language, key), user, setUser, theme, setTheme, notice, setNotice, savedItems, toggleSavedItem }), [language, user, theme, notice, savedItems])
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useApp = () => useContext(AppContext)