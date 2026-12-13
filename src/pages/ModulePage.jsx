import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import SafeHerPhoto from '../components/SafeHerPhoto.jsx'
import ModuleWorkspaces from './ModuleWorkspaces.jsx'
import { modules } from '../data.js'
import { useApp } from '../context/AppContext.jsx'

export default function ModulePage() {
  const { id, view, itemId } = useParams()
  const { t, language } = useApp()
  const module = modules.find((item) => item.id === id) || modules[0]
  const defaultView = { community: 'feed', opportunities: 'browse', safety: 'report', academy: 'catalog', careers: 'jobs' }[module.id] || 'overview'
  const moduleTitles = { learning: 'ትምህርት', community: 'ማህበረሰብ', opportunities: 'እድሎች', innovation: 'ፈጠራ', safety: 'ደህንነት እና ድጋፍ', academy: 'የማብቃት አካዳሚ', careers: 'ስራ መንገድ', institutions: 'የተቋም እይታ' }
  const translatedTitle = language === 'am' ? moduleTitles[module.id] || module.title : module.title
  return <section className="module-page section-wrap"><Link to="/#platform" className="back-link"><ArrowLeft size={16}/> {t('allModules')}</Link><div className={`module-hero tint-${module.tint}`}><div className="module-hero-copy"><span className="section-kicker">SAFEHER / {module.letter}</span><h1>{translatedTitle}</h1><p>{module.description}</p></div><SafeHerPhoto className="module-hero-photo" image={module.image} alt={module.imageAlt}/></div><ModuleWorkspaces id={module.id} view={view || defaultView} itemId={itemId}/></section>
}