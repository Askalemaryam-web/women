import { Globe2 } from 'lucide-react'
import { languageOptions } from '../i18n.js'
import { useApp } from '../context/AppContext.jsx'

export default function LanguageSelect({ className = '' }) {
  const { language, setLanguage, t } = useApp()
  return <label className={`language-select ${className}`.trim()} aria-label={t('language')} title={t('selectedLanguage')}>
    <Globe2 size={16}/>
    <select value={language} onChange={(event) => setLanguage(event.target.value)} aria-label={t('language')}>
      {languageOptions.map((option) => <option key={option.code} value={option.code}>{option.native}</option>)}
    </select>
  </label>
}
