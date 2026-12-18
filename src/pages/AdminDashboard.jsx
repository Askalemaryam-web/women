import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Activity, Bell, FileWarning, GraduationCap, LayoutDashboard, LogOut, Settings, ShieldCheck, UsersRound } from 'lucide-react'
import SafeHerLogo from '../components/SafeHerLogo.jsx'
import { useApp } from '../context/AppContext.jsx'
import useStoredState from '../hooks/useStoredState.js'

export default function AdminDashboard() {
  const { user, setUser, setNotice, t } = useApp()
  const navigate = useNavigate()
  const [section, setSection] = useState('overview')
  const [query, setQuery] = useState('')
  const [adminScholarships, setAdminScholarships] = useStoredState('safeher-admin-scholarships', [
    { id: 'initial-1', title: 'Women in STEM Fellowship', deadline: '2027-03-28', status: 'Active' },
  ])
  const accounts = JSON.parse(localStorage.getItem('safeher-demo-accounts') || '[]')
  const filtered = accounts.filter((account) => `${account.name} ${account.email} ${account.role}`.toLowerCase().includes(query.toLowerCase()))
  const sections = [
    ['overview', t('adminOverview'), LayoutDashboard], ['users', t('userManagement'), UsersRound],
    ['scholarships', t('myScholarships'), GraduationCap], ['mentors', t('mentorManagement'), UsersRound],
    ['community', t('communityManagement'), Activity], ['safety', t('safetyReports'), FileWarning],
    ['notifications', t('notificationManagement'), Bell], ['settings', t('systemSettings'), Settings],
  ]

  async function logout() {
    try {
      const response = await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' })
      if (!response.ok) setNotice('adminLogoutError')
    } catch {
      setNotice('adminLogoutError')
    }
    setUser(null)
    sessionStorage.removeItem('safeher-session')
    navigate('/')
  }

  function deactivate(email) {
    if (!window.confirm(t('deactivateAccountConfirm', { email }))) return
    const updated = accounts.map((account) => account.email === email ? { ...account, active: false } : account)
    localStorage.setItem('safeher-demo-accounts', JSON.stringify(updated))
    setNotice('accountDeactivatedNotice')
  }

  return <section className="dashboard-page admin-dashboard-page">
    <aside className="dashboard-sidebar admin-sidebar">
      <Link to="/" className="brand"><SafeHerLogo/></Link>
      <div className="sidebar-label">{t('admin')}</div>
      {sections.map(([id, label, Icon]) => <button key={id} className={`side-link ${section === id ? 'active' : ''}`} onClick={() => setSection(id)}><Icon size={17}/>{label}</button>)}
      <div className="sidebar-bottom"><button className="side-link" onClick={logout}><LogOut size={17}/> {t('adminSignOut')}</button></div>
    </aside>
    <div className="dashboard-main">
      <header className="dashboard-header"><div><span className="section-kicker">{t('administratorSpace')}</span><h1>{t('adminWelcome', { name: user?.name?.split(' ')[0] || t('admin') })}</h1><p>{t('adminDescription')}</p></div><span className="admin-badge"><ShieldCheck size={16}/> {t('authorizedDemo')}</span></header>
      {section === 'overview' && <><div className="metric-grid admin-metric-grid"><Metric label={t('registeredUsers')} value={String(accounts.length)} detail={t('browserDemoAccounts')} icon={UsersRound}/><Metric label={t('myScholarships')} value="5" detail={t('sampleListings')} icon={GraduationCap}/><Metric label={t('safetyReports')} value={String(JSON.parse(localStorage.getItem('safeher-incident-reports') || '[]').length)} detail={t('localDemoReports')} icon={FileWarning}/></div><article className="dash-panel admin-overview"><h3>{t('recentActivity')}</h3><div className="role-feed"><div className="role-feed-item"><Activity size={18}/><div><strong>{t('demoAccountActivity')}</strong><p>{t('localAccountNotice')}</p></div></div></div></article></>}
      {section === 'users' && <><SectionTitle title={t('userManagement')} description={t('userManagementDescription')}/><label className="workspace-search"><UsersRound size={18}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('searchUsersPlaceholder')}/></label><div className="role-table"><div className="role-table-row role-table-head"><strong>{t('name')}</strong><strong>{t('emailRole')}</strong><strong>{t('action')}</strong></div>{filtered.map((account) => <div className="role-table-row" key={account.email}><strong>{account.name}</strong><span>{account.email} · {t(account.role)}{account.active === false ? ` · ${t('userStatusDeactivated')}` : ''}</span><button className="button button-soft" disabled={account.active === false} onClick={() => deactivate(account.email)}>{t('deactivateAction')}</button></div>)}</div></>}
      {section === 'scholarships' && <><SectionTitle title={t('scholarshipManagement')} description={t('scholarshipManagementDescription')}/><form className="workspace-form inline-form" onSubmit={(event) => { event.preventDefault(); const data = new FormData(event.currentTarget); setAdminScholarships([...adminScholarships, { id: `admin-${Date.now()}`, title: String(data.get('title')).trim(), deadline: String(data.get('deadline')), status: 'Active' }]); event.currentTarget.reset(); setNotice(t('listingAddedNotice')) }}><label>{t('scholarshipTitle')}<input name="title" required minLength="3"/></label><label>{t('deadlineLabel')}<input name="deadline" type="date" required/></label><button className="button button-solid" type="submit">{t('addListing')}</button></form><div className="workspace-card-grid">{adminScholarships.map((item) => <article className="workspace-card" key={item.id}><span className="sample-tag">{t(item.status)}</span><h3>{item.title}</h3><p>{t('deadlineLabel')}: {item.deadline}</p><button className="button button-soft" onClick={() => { if (window.confirm(t('scholarshipRemoveConfirm', { title: item.title }))) { setAdminScholarships(adminScholarships.filter((entry) => entry.id !== item.id)); setNotice(t('scholarshipRemovedNotice')) } }}>{t('removeListing')}</button></article>)}</div></>}
      {section === 'mentors' && <><SectionTitle title={t('mentorManagement')} description={t('mentorManagementDescription')}/><div className="workspace-card-grid">{accounts.filter((account) => account.role === 'mentor').map((account) => <article className="workspace-card" key={account.email}><h3>{account.name}</h3><p>{account.email}</p><span className="sample-tag">{t('demoMentor')}</span></article>)}</div></>}
      {section === 'community' && <><SectionTitle title={t('communityManagement')} description={t('communityManagementDescription')}/><div className="workspace-note"><ShieldCheck size={18}/><p>{t('backendModerationNotice')}</p></div></>}
      {section === 'safety' && <><SectionTitle title={t('safetyReports')} description={t('safetyManagementDescription')}/><div className="workspace-card-grid">{JSON.parse(localStorage.getItem('safeher-incident-reports') || '[]').map((report) => <article className="workspace-card" key={report.reference}><span className="sample-tag">{t('localDemoReports')}</span><h3>{report.title}</h3><p>{report.category}</p><div className="card-meta"><span>{report.reference}</span></div></article>)}</div></>}
      {section === 'notifications' && <><SectionTitle title={t('notificationManagement')} description={t('notificationManagementDescription')}/><form className="workspace-form" onSubmit={(event) => { event.preventDefault(); const form = new FormData(event.currentTarget); setNotice({ key: 'localAnnouncementPrepared', values: { title: form.get('title') } }); event.currentTarget.reset() }}><label>{t('announcementTitle')}<input name="title" required minLength="4"/></label><button className="button button-solid" type="submit">{t('saveAnnouncement')}</button></form></>}
      {section === 'settings' && <><SectionTitle title={t('systemSettings')} description={t('settingsDescription')}/><div className="workspace-note"><ShieldCheck size={18}/><p>{t('frontendRoleNotice')}</p></div></>}
    </div>
  </section>
}

function Metric({ label, value, detail, icon: Icon }) { return <article className="metric-card"><span className="metric-icon metric-amber"><Icon size={18}/></span><div><span className="metric-label">{label}</span><strong>{value}</strong><small>{detail}</small></div></article> }
function SectionTitle({ title, description }) { const { t } = useApp(); return <header className="workspace-section-heading"><div><span className="section-kicker">{t('safeherAdmin')}</span><h2>{title}</h2><p>{description}</p></div></header> }
