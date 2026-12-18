import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, Bell, CloudSun, Menu, Sun, X } from 'lucide-react'
import { AnnouncementMarquee } from './SafeHerMarquee.jsx'
import { useApp } from '../context/AppContext.jsx'
import SafeHerLogo from './SafeHerLogo.jsx'
import LanguageSelect from './LanguageSelect.jsx'

export default function Layout() {
  const { t, user, setTheme, theme, notice } = useApp()
  const [open, setOpen] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  return (
    <div className="app-shell">
      <AnnouncementMarquee/>
      <header className="topbar">
        <Link to="/" className="brand" onClick={() => setOpen(false)}><SafeHerLogo/></Link>
        <button className="icon-btn menu-toggle" aria-label={t('toggleNavigation')} onClick={() => setOpen(!open)}>{open ? <X size={21}/> : <Menu size={21}/>}</button>
        <nav className={`main-nav ${open ? 'is-open' : ''}`}>
          <NavLink to="/" end onClick={() => setOpen(false)}>{t('home')}</NavLink>
          <a href="/#platform" onClick={() => setOpen(false)}>{t('platform')}</a>
          <a href="/#impact" onClick={() => setOpen(false)}>{t('impact')}</a>
          {user && <NavLink to={user.role === 'administrator' ? '/admin/dashboard/overview' : user.role === 'mentor' ? '/mentor/dashboard/overview' : '/user/dashboard/overview'} onClick={() => setOpen(false)}>{t('dashboard')}</NavLink>}
          <div className="mobile-controls"><button className="icon-btn" onClick={() => setTheme(theme === 'light' ? 'warm' : 'light')} aria-label={theme === 'light' ? t('warmCreamTheme') : t('whitePaperTheme')}>{theme === 'light' ? <CloudSun size={18}/> : <Sun size={18}/>}</button><LanguageSelect/></div>
        </nav>
        <div className="top-actions">
          <button className="icon-btn theme-toggle" onClick={() => setTheme(theme === 'light' ? 'warm' : 'light')} aria-label={theme === 'light' ? t('warmCreamTheme') : t('whitePaperTheme')}>{theme === 'light' ? <CloudSun size={18}/> : <Sun size={18}/>}</button>
          <LanguageSelect/>
          <div className="notification-wrap"><button className="icon-btn notification-btn" aria-label={t('notifications')} onClick={() => setShowNotifications(!showNotifications)}><Bell size={18}/><span className="notification-dot"/></button>{showNotifications && <div className="notification-pop"><strong>{t('notifications')}</strong><p>{t('notificationPrompt')}</p><button onClick={() => { setShowNotifications(false); navigate('/module/opportunities') }}>{t('viewOpportunities')} <ArrowRight size={14}/></button></div>}</div>
          {user ? <Link className="profile-chip" to={user.role === 'administrator' ? '/admin/dashboard/overview' : user.role === 'mentor' ? '/mentor/dashboard/overview' : '/user/dashboard/overview'}><span className="avatar">{user.name?.[0]?.toUpperCase() || 'S'}</span><span>{user.name?.split(' ')[0]}</span></Link> : <Link className="button button-small button-solid" to="/auth">{t('signIn')}</Link>}
        </div>
      </header>
      <main><AnimatePresence mode="wait" initial={false}><motion.div key={location.pathname} initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: .22, ease: 'easeOut' }}><Outlet/></motion.div></AnimatePresence></main>
      <footer className="footer"><div className="footer-inner"><div><Link to="/" className="brand footer-brand"><SafeHerLogo/></Link><p>{t('heroText')}</p></div><div className="footer-links"><a href="/#platform">{t('footerPlatform')}</a><a href="/#impact">{t('impact')}</a><Link to="/module/safety">{t('footerSupport')}</Link><Link to="/auth">{t('footerJoin')}</Link></div><div className="footer-bottom"><span>© 2026 SAFHER. {t('together')}.</span><span className="flag-stripe"><i/><i/><i/></span></div></div></footer>
      {notice && <div className="toast" role="status">{t(notice)}</div>}
    </div>
  )
}