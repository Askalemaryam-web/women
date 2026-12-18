import { Link, NavLink, useNavigate } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import SafeHerLogo from '../../components/SafeHerLogo.jsx'
import { useApp } from '../../context/AppContext.jsx'
import LanguageSelect from '../../components/LanguageSelect.jsx'

export default function DashboardShell({ roleLabel, basePath, items, children }) {
  const { user, setUser, setNotice, t } = useApp()
  const navigate = useNavigate()
  const roleKey = roleLabel === 'Administrator' ? 'admin' : roleLabel === 'Mentor' ? 'mentor' : 'student'
  async function logout() {
    if (user?.role === 'administrator') {
      try {
        const response = await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' })
        if (!response.ok) setNotice('adminLogoutError')
      } catch {
        setNotice('adminLogoutError')
      }
    }
    setUser(null)
    sessionStorage.removeItem('safeher-session')
    navigate('/')
  }
  return <section className="actor-dashboard">
    <aside className="actor-sidebar">
      <Link to="/" className="brand"><SafeHerLogo/></Link>
      <div className="actor-role"><span>SAFHER</span><strong>{t(roleKey)} {t('dashboard')}</strong></div>
      <nav>{items.map(({ path, label, icon: Icon }) => <NavLink key={path} to={`${basePath}/${path}`} className={({ isActive }) => `actor-side-link ${isActive ? 'active' : ''}`}><Icon size={17}/><span>{t(label)}</span></NavLink>)}</nav>
      <button className="actor-side-link actor-logout" onClick={logout}><LogOut size={17}/><span>{t('signOut')}</span></button>
    </aside>
    <main className="actor-main">
      <header className="actor-header"><div><span>{t('FRONTEND DEMONSTRATION')}</span><strong>{user?.name || t(roleKey)}</strong></div><div className="actor-header-actions"><LanguageSelect className="actor-language-select"/><div className="actor-avatar">{user?.name?.[0]?.toUpperCase() || t(roleKey)[0]}</div></div></header>
      {children}
    </main>
  </section>
}
