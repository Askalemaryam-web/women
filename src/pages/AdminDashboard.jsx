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
    ['overview', 'Overview', LayoutDashboard], ['users', 'User Management', UsersRound],
    ['scholarships', 'Scholarships', GraduationCap], ['mentors', 'Mentor Management', UsersRound],
    ['community', 'Community', Activity], ['safety', 'Safety Reports', FileWarning],
    ['notifications', 'Notifications', Bell], ['settings', 'System Settings', Settings],
  ]

  function logout() {
    setUser(null)
    sessionStorage.removeItem('safeher-session')
    navigate('/')
  }

  function deactivate(email) {
    if (!window.confirm(`Deactivate the local demo account ${email}?`)) return
    const updated = accounts.map((account) => account.email === email ? { ...account, active: false } : account)
    localStorage.setItem('safeher-demo-accounts', JSON.stringify(updated))
    setNotice('Demo account deactivated locally.')
  }

  return <section className="dashboard-page admin-dashboard-page">
    <aside className="dashboard-sidebar admin-sidebar">
      <Link to="/" className="brand"><SafeHerLogo/></Link>
      <div className="sidebar-label">{t('admin')}</div>
      {sections.map(([id, label, Icon]) => {
        const translated = { overview: t('adminOverview'), users: t('userManagement'), scholarships: t('scholarshipManagement'), mentors: t('mentorManagement'), community: t('communityManagement'), safety: t('safetyReports'), notifications: t('notificationManagement'), settings: t('systemSettings') }
        return <button key={id} className={`side-link ${section === id ? 'active' : ''}`} onClick={() => setSection(id)}><Icon size={17}/>{translated[id] || label}</button>
      })}
      <div className="sidebar-bottom"><button className="side-link" onClick={logout}><LogOut size={17}/> Sign out</button></div>
    </aside>
    <div className="dashboard-main">
      <header className="dashboard-header"><div><span className="section-kicker">ADMINISTRATOR SPACE</span><h1>Welcome, {user?.name?.split(' ')[0] || 'Administrator'}</h1><p>Platform administration and authorized oversight.</p></div><span className="admin-badge"><ShieldCheck size={16}/> Authorized demo session</span></header>
      {section === 'overview' && <><div className="metric-grid admin-metric-grid"><Metric label={t('registeredUsers')} value={String(accounts.length)} detail="Browser demo accounts" icon={UsersRound}/><Metric label={t('myScholarships')} value="5" detail="Sample listings" icon={GraduationCap}/><Metric label={t('safetyReports')} value={String(JSON.parse(localStorage.getItem('safeher-incident-reports') || '[]').length)} detail="Local demo reports" icon={FileWarning}/></div><article className="dash-panel admin-overview"><h3>{t('recentActivity')}</h3><div className="role-feed"><div className="role-feed-item"><Activity size={18}/><div><strong>Demo account activity</strong><p>Account and role changes remain local to this browser.</p></div></div></div></article></>}
      {section === 'users' && <><SectionTitle title="User Management" description="Search demo accounts and manage local account status."/><label className="workspace-search"><UsersRound size={18}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search users"/></label><div className="role-table"><div className="role-table-row role-table-head"><strong>Name</strong><strong>Email / Role</strong><strong>Action</strong></div>{filtered.map((account) => <div className="role-table-row" key={account.email}><strong>{account.name}</strong><span>{account.email} · {account.role}{account.active === false ? ' · Deactivated' : ''}</span><button className="button button-soft" disabled={account.active === false} onClick={() => deactivate(account.email)}>Deactivate</button></div>)}</div></>}
      {section === 'scholarships' && <><SectionTitle title="Scholarship Management" description="Add and remove browser-local demonstration listings."/><form className="workspace-form inline-form" onSubmit={(event) => { event.preventDefault(); const data = new FormData(event.currentTarget); setAdminScholarships([...adminScholarships, { id: `admin-${Date.now()}`, title: String(data.get('title')).trim(), deadline: String(data.get('deadline')), status: 'Active' }]); event.currentTarget.reset(); setNotice('Local scholarship listing added.') }}><label>Scholarship title<input name="title" required minLength="3"/></label><label>Deadline<input name="deadline" type="date" required/></label><button className="button button-solid" type="submit">Add listing</button></form><div className="workspace-card-grid">{adminScholarships.map((item) => <article className="workspace-card" key={item.id}><span className="sample-tag">{item.status}</span><h3>{item.title}</h3><p>Deadline: {item.deadline}</p><button className="button button-soft" onClick={() => { if (window.confirm(`Remove ${item.title}?`)) { setAdminScholarships(adminScholarships.filter((entry) => entry.id !== item.id)); setNotice('Local scholarship listing removed.') } }}>Remove listing</button></article>)}</div></>}
      {section === 'mentors' && <><SectionTitle title="Mentor Management" description="Review mentor accounts and authorization status."/><div className="workspace-card-grid">{accounts.filter((account) => account.role === 'mentor').map((account) => <article className="workspace-card" key={account.email}><h3>{account.name}</h3><p>{account.email}</p><span className="sample-tag">DEMO MENTOR</span></article>)}</div></>}
      {section === 'community' && <><SectionTitle title="Community Management" description="Review local discussion and report controls."/><div className="workspace-note"><ShieldCheck size={18}/><p>Community moderation requires a connected backend for durable reports and content removal.</p></div></>}
      {section === 'safety' && <><SectionTitle title="Safety and Incident Management" description="Only local demonstration reports are visible."/><div className="workspace-card-grid">{JSON.parse(localStorage.getItem('safeher-incident-reports') || '[]').map((report) => <article className="workspace-card" key={report.reference}><span className="sample-tag">LOCAL DEMO</span><h3>{report.title}</h3><p>{report.category}</p><div className="card-meta"><span>{report.reference}</span></div></article>)}</div></>}
      {section === 'notifications' && <><SectionTitle title="Notification Management" description="Create and review browser-local announcements."/><form className="workspace-form" onSubmit={(event) => { event.preventEvent?.(); event.preventDefault(); const form = new FormData(event.currentTarget); setNotice(`Announcement prepared locally: ${form.get('title')}`); event.currentTarget.reset() }}><label>Announcement title<input name="title" required minLength="4"/></label><button className="button button-solid" type="submit">Save local announcement</button></form></>}
      {section === 'settings' && <><SectionTitle title="System Settings" description="Role and authorization settings require a backend."/><div className="workspace-note"><ShieldCheck size={18}/><p>Frontend role checks are for demonstration only. Authorize administrative operations on a secure backend before production use.</p></div></>}
    </div>
  </section>
}

function Metric({ label, value, detail, icon: Icon }) { return <article className="metric-card"><span className="metric-icon metric-amber"><Icon size={18}/></span><div><span className="metric-label">{label}</span><strong>{value}</strong><small>{detail}</small></div></article> }
function SectionTitle({ title, description }) { return <header className="workspace-section-heading"><div><span className="section-kicker">SAFEHER ADMIN</span><h2>{title}</h2><p>{description}</p></div></header> }
