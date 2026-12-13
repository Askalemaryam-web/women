import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ArrowRight, Bell, Bookmark, Bot, BriefcaseBusiness, CalendarDays, Check, ChevronRight, GraduationCap, LayoutDashboard, LogOut, MessageCircle, Search, Send, Settings, ShieldCheck, Upload, UsersRound, X } from 'lucide-react'
import { impactData, opportunities } from '../data.js'
import { useApp } from '../context/AppContext.jsx'
import useStoredState from '../hooks/useStoredState.js'
import SafeHerLogo from '../components/SafeHerLogo.jsx'
import { getMockAIResponse } from '../services/mock/safeherMockService.js'

const studentSections = [
  ['overview', 'Overview', LayoutDashboard], ['courses', 'My Courses', GraduationCap],
  ['ai', 'SafeHer AI Assistant', Bot],
  ['applications', 'My Applications', BriefcaseBusiness], ['scholarships', 'My Scholarships', Bookmark],
  ['mentors', 'My Mentors', UsersRound], ['saved', 'Saved Opportunities', Bookmark],
  ['notifications', 'Notifications', Bell],
]
const mentorSections = [
  ['overview', 'Overview', LayoutDashboard], ['students', 'My Students', UsersRound],
  ['mentorships', 'Assigned Mentorships', GraduationCap], ['progress', 'Student Progress', ArrowRight],
  ['communication', 'Communication', MessageCircle], ['notifications', 'Notifications', Bell],
]
const adminSections = [
  ['overview', 'Overview', LayoutDashboard], ['users', 'User Management', UsersRound],
  ['students', 'Student Management', GraduationCap], ['mentors', 'Mentor Management', UsersRound],
  ['statistics', 'Platform Statistics', BriefcaseBusiness], ['settings', 'Account Management', Settings],
]

export default function Dashboard() {
  const { role } = useParams()
  const { user, setUser, setNotice, savedItems, toggleSavedItem, t } = useApp()
  const navigate = useNavigate()
  const [section, setSection] = useState('overview')
  const [editing, setEditing] = useState(false)
  const [query, setQuery] = useState('')
  const [appointments, setAppointments] = useStoredState('safeher-appointments', [])
  const [applications, setApplications] = useStoredState('safeher-applications', [
    { id: 1, title: 'Women in STEM Fellowship', status: 'Submitted', progress: 100 },
    { id: 2, title: 'Digital Futures Internship', status: 'In review', progress: 72 },
  ])
  const [notifications, setNotifications] = useStoredState('safeher-notifications', [
    { id: 1, title: 'STEM Fellowship deadline', text: 'Applications close March 28.', unread: true },
    { id: 2, title: 'Leadership course added', text: 'A new course is available in the academy.', unread: true },
  ])
  const normalizedRole = role === 'student' ? 'user' : role
  const roleName = normalizedRole === 'mentor' ? 'Mentor' : 'User'
  const sections = normalizedRole === 'mentor' ? mentorSections : studentSections
  const RoleIcon = sections.find((item) => item[0] === section)?.[2] || LayoutDashboard

  function logout() {
    setUser(null)
    sessionStorage.removeItem('safeher-session')
    navigate('/')
  }

  function saveProfile(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const next = {
      ...user,
      name: String(form.get('name')).trim(),
      email: String(form.get('email')).trim(),
      phone: String(form.get('phone')).trim(),
    }
    setUser(next)
    const accounts = JSON.parse(localStorage.getItem('safeher-demo-accounts') || '[]')
    localStorage.setItem('safeher-demo-accounts', JSON.stringify(accounts.map((account) => account.email === user.email ? next : account)))
    setEditing(false)
    setNotice('Profile updated in this browser.')
  }

  return <section className="dashboard-page">
    <aside className="dashboard-sidebar">
      <Link to="/" className="brand"><SafeHerLogo/></Link>
      <div className="sidebar-label">{t('yourWorkspace')}</div>
      {sections.map(([id, label, Icon]) => {
        const labels = { overview: t('overview'), ai: t('aiAssistant'), courses: t('myCourses'), applications: t('myApplications'), scholarships: t('myScholarships'), mentors: t('myMentors'), saved: t('savedOpportunities'), notifications: t('notifications'), profile: t('profileSettings') }
        return <button key={id} className={`side-link ${section === id ? 'active' : ''}`} onClick={() => { setSection(id); setQuery('') }}><Icon size={17}/>{labels[id] || label}{id === 'notifications' && notifications.some((item) => item.unread) && <i className="side-notification"/>}</button>
      })}
      <div className="sidebar-bottom"><button className="side-link" onClick={() => setEditing(true)}><Settings size={17}/> {t('profileSettings')}</button><button className="side-link" onClick={logout}><LogOut size={17}/> {t('signOut')}</button></div>
    </aside>
    <div className="dashboard-main">
      <header className="dashboard-header"><div><span className="section-kicker">{roleName.toUpperCase()} SPACE</span><h1>Hello, {user?.name?.split(' ')[0] || roleName}</h1><p>Here is what is moving forward today.</p></div><div className="dashboard-header-actions"><button className="icon-btn" aria-label="Notifications" onClick={() => setSection('notifications')}><Bell size={18}/>{notifications.some((item) => item.unread) && <i/>}</button><span className="avatar dashboard-avatar">{user?.name?.[0]?.toUpperCase() || roleName[0]}</span></div></header>
      {editing && <div className="profile-edit-modal" role="dialog" aria-modal="true"><form onSubmit={saveProfile}><button type="button" className="modal-close icon-btn" aria-label="Close profile settings" onClick={() => setEditing(false)}><X size={18}/></button><span className="section-kicker">PROFILE</span><h2>Edit your profile</h2><label>Full name<input name="name" defaultValue={user?.name || ''} required/></label><label>Email address<input name="email" type="email" defaultValue={user?.email || ''} required/></label><label>Phone number<input name="phone" type="tel" defaultValue={user?.phone || ''} required/></label><div className="profile-role"><ShieldCheck size={16}/><span>Account type</span><strong>{roleName}</strong></div><button className="button button-solid" type="submit"><Check size={16}/> Save changes</button></form></div>}

      {normalizedRole === 'user' && <StudentView section={section} savedItems={savedItems} toggleSavedItem={toggleSavedItem} applications={applications} setApplications={setApplications} notifications={notifications} setNotifications={setNotifications} query={query} setQuery={setQuery} appointments={appointments} setAppointments={setAppointments}/>}
      {normalizedRole === 'mentor' && <MentorView section={section} query={query} setQuery={setQuery} setNotice={setNotice}/>}
      <p className="dashboard-disclaimer">SafeHer demo workspace: data is local to this browser. It does not provide real authentication or backend services.</p>
    </div>
  </section>
}

function StudentView({ section, savedItems, toggleSavedItem, applications, setApplications, notifications, setNotifications, query, setQuery, appointments, setAppointments }) {
  const { t } = useApp()
  const [aiMessages, setAiMessages] = useStoredState('safeher-ai-history', [
    { id: 'welcome', sender: 'assistant', text: 'Hello. I am the SafeHer demo assistant. I can help you plan studies, scholarships, a CV, or mentorship.' },
  ])
  const [aiDraft, setAiDraft] = useState('')
  const [aiLoading, setAiLoading] = useState(false)
  const [scholarshipApplications, setScholarshipApplications] = useStoredState('safeher-scholarship-applications', [])
  const [applicationMessage, setApplicationMessage] = useState('')
  function sendAI(event) {
    event.preventDefault()
    const text = aiDraft.trim()
    if (!text) return
    setAiMessages((current) => [...current, { id: `u-${Date.now()}`, sender: 'user', text }])
    setAiDraft('')
    setAiLoading(true)
    window.setTimeout(() => {
      setAiMessages((current) => [...current, { id: `a-${Date.now()}`, sender: 'assistant', text: getMockAIResponse(text) }])
      setAiLoading(false)
    }, 550)
  }
  if (section === 'overview') return <><div className="dash-welcome"><div><span className="welcome-badge"><GraduationCap size={15}/> STUDENT JOURNEY</span><h2>Make today count.</h2><p>Your courses, applications, scholarships, and mentors stay connected here.</p><Link to="/module/academy" className="button button-solid">Continue learning <ArrowRight size={16}/></Link></div></div><div className="metric-grid"><Metric label="Courses" value="3" detail="1 completed · 2 ongoing" icon={GraduationCap}/><Metric label="Applications" value={String(applications.length)} detail="2 active submissions" icon={BriefcaseBusiness}/><Metric label="Saved" value={String(savedItems.length)} detail="Opportunities saved" icon={Bookmark}/></div><div className="dashboard-columns"><article className="dash-panel progress-panel"><PanelTitle kicker="LEARNING MOMENTUM" title="Progress overview"/><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={impactData}><defs><linearGradient id="student-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#D99A24" stopOpacity=".24"/><stop offset="100%" stopColor="#D99A24" stopOpacity="0"/></linearGradient></defs><CartesianGrid strokeDasharray="3 5" vertical={false} stroke="#F5EBDD"/><XAxis dataKey="month" axisLine={false} tickLine={false}/><YAxis axisLine={false} tickLine={false}/><Tooltip/><Area type="monotone" dataKey="learners" stroke="#D99A24" fill="url(#student-fill)"/></AreaChart></ResponsiveContainer></div></article><article className="dash-panel"><PanelTitle kicker="NEXT STEPS" title="Keep your rhythm"/><ListRow title="Finish leadership foundations" detail="2 lessons remaining"/><ListRow title="Review STEM fellowship" detail="Deadline Mar 28"/><ListRow title="Message a mentor" detail="Monthly check-in"/></article></div></>
  if (section === 'courses') return <Section title="My Courses" description="Ongoing and completed learning paths."><div className="workspace-card-grid"><CourseCard title="Leadership Foundations" detail="Ongoing · 68%" progress={68}/><CourseCard title="Digital Skills for Careers" detail="Ongoing · 42%" progress={42}/><CourseCard title="Financial Confidence" detail="Completed · 100%" progress={100}/></div></Section>
  if (section === 'ai') return <Section title="SafeHer AI Assistant" description="Frontend demonstration only. Messages use local mock guidance and are not sent to an AI service."><div className="ai-chat-panel"><div className="ai-chat-history" aria-live="polite">{aiMessages.map((item) => <article className={`ai-message ${item.sender}`} key={item.id}><span>{item.sender === 'assistant' ? 'SafeHer Assistant' : 'You'}</span><p>{item.text}</p></article>)}</div>{aiLoading && <p className="workspace-inline-notice">Preparing a demo response…</p>}<form className="conversation-compose" onSubmit={sendAI}><input value={aiDraft} onChange={(event) => setAiDraft(event.target.value)} maxLength="500" placeholder="Ask about scholarships, CVs, careers, or study plans…" disabled={aiLoading}/><button className="comment-send" disabled={aiLoading} aria-label="Send AI message"><Send size={16}/></button></form></div></Section>
  if (section === 'applications') return <><Section title="My Applications" description="Track submitted applications and their current status."><SearchBox value={query} onChange={setQuery} placeholder="Search applications"/><div className="role-table"><TableHeader/><>{applications.filter((item) => item.title.toLowerCase().includes(query.toLowerCase())).map((item) => <div className="role-table-row" key={item.id}><strong>{item.title}</strong><span className="status-pill">{item.status}</span><span>{item.progress}%</span></div>)}</></div>{applications.length === 0 && <Empty text="No applications yet."/>}</Section>{scholarshipApplications.length > 0 && <Section title="Scholarship application history" description="Demo submissions and document metadata stored locally."><div className="workspace-card-grid">{scholarshipApplications.map((item) => <article className="workspace-card" key={item.id}><span className="sample-tag">{item.status}</span><h3>{item.title}</h3><p>{item.category}</p><div className="card-meta"><span>{item.documentName || 'No document uploaded'}</span><span>{item.created}</span></div></article>)}</div></Section>}</>
  if (section === 'scholarships') return <><Section title="My Scholarships" description="Submit a local scholarship application and attach document metadata."><form className="workspace-form" onSubmit={(event) => { event.preventDefault(); const data = new FormData(event.currentTarget); const file = data.get('document'); const title = String(data.get('title') || '').trim(); if (title.length < 3) { setApplicationMessage('Enter a scholarship title.'); return } const next = { id: `app-${Date.now()}`, title, category: String(data.get('category')), documentName: file?.name || '', status: 'Submitted locally', created: new Date().toLocaleString() }; setScholarshipApplications([next, ...scholarshipApplications]); setApplications([{ id: Date.now(), title, status: 'Submitted locally', progress: 100 }, ...applications]); setApplicationMessage('Scholarship application saved locally. No document or form was sent to a provider.'); event.currentTarget.reset() }}><label>Scholarship title<input name="title" required minLength="3" placeholder="Scholarship name"/></label><label>Category<select name="category"><option>Scholarship</option><option>Fellowship</option><option>Exchange</option><option>Internship</option></select></label><label>Supporting document<input name="document" type="file" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"/></label><p className="workspace-note-text">Only file name and application metadata are saved locally. File contents are not uploaded or stored.</p><button className="button button-solid" type="submit"><Upload size={16}/> Save application</button></form>{applicationMessage && <p className="workspace-inline-notice" role="status">{applicationMessage}</p>}</Section><Section title="Available scholarships" description="Browse and prepare sample opportunities."><div className="workspace-card-grid">{opportunities.map((item) => <article className="workspace-card" key={item.title}><span className="sample-tag">{item.tag}</span><h3>{item.title}</h3><p>{item.type} · {item.place}</p><div className="card-meta"><span>{item.deadline}</span></div><Link className="button button-soft" to="/module/opportunities/browse">View details <ArrowRight size={15}/></Link></article>)}</div></Section></>
  if (section === 'mentors') return <Section title="My Mentors" description="Find a mentor and book a local demonstration appointment."><div className="workspace-card-grid"><MentorCard name="Selam Wondimu" field="Leadership & careers" progress="60%" onBook={() => setAppointments([...appointments, { id: `apt-${Date.now()}`, mentor: 'Selam Wondimu', date: 'Next available slot', status: 'Requested locally' }])}/><MentorCard name="Liya Tesfaye" field="STEM pathways" progress="45%" onBook={() => setAppointments([...appointments, { id: `apt-${Date.now()}`, mentor: 'Liya Tesfaye', date: 'Next available slot', status: 'Requested locally' }])}/></div>{appointments.length > 0 && <Section title="Appointment history" description="Local booking requests and statuses."><div className="role-table"><div className="role-table-row role-table-head"><strong>Mentor</strong><strong>Schedule</strong><strong>Status</strong></div>{appointments.map((item) => <div className="role-table-row" key={item.id}><strong>{item.mentor}</strong><span>{item.date}</span><span className="status-pill">{item.status}</span></div>)}</div></Section>}</Section>
  if (section === 'saved') return <Section title="Saved Opportunities" description="Remove items you no longer want to track."><div className="workspace-card-grid">{savedItems.length ? savedItems.map((item) => <article className="workspace-card" key={item}><span className="card-icon"><Bookmark size={20}/></span><h3>{item}</h3><button className="button button-soft" onClick={() => toggleSavedItem(item)}>Remove <X size={14}/></button></article>) : <Empty text="No saved opportunities yet. Browse the opportunities workspace."/>}</div></Section>
  if (section === 'notifications') return <Section title="Notifications" description="Application updates, scholarship announcements, and system messages." action={<button className="button button-soft" onClick={() => setNotifications(notifications.map((item) => ({ ...item, unread: false })))}>Mark all read</button>}><div className="role-feed">{notifications.map((item) => <article className={item.unread ? 'role-feed-item unread' : 'role-feed-item'} key={item.id}><Bell size={18}/><div><strong>{item.title}</strong><p>{item.text}</p></div></article>)}</div></Section>
  return null
}

function MentorView({ section, query, setQuery, setNotice }) {
  if (section === 'overview') return <><div className="dash-welcome mentor-welcome"><div><span className="welcome-badge"><UsersRound size={15}/> MENTOR WORKSPACE</span><h2>Guide the next step.</h2><p>Review assigned students, progress updates, and communication requests.</p></div></div><div className="metric-grid"><Metric label="Active students" value="12" detail="3 check-ins due" icon={UsersRound}/><Metric label="Mentorships" value="8" detail="Across 4 pathways" icon={GraduationCap}/><Metric label="Unread messages" value="5" detail="Awaiting response" icon={MessageCircle}/></div></>
  if (section === 'students') return <Section title="My Students" description="Students assigned to your mentorship group."><SearchBox value={query} onChange={setQuery} placeholder="Search students"/><StudentTable query={query}/></Section>
  if (section === 'mentorships') return <Section title="Assigned Mentorships" description="Current mentoring plans and scheduled sessions."><div className="workspace-card-grid"><MentorPlan title="STEM Career Pathway" detail="5 students · Monthly check-in"/><MentorPlan title="Leadership Cohort" detail="3 students · Weekly session"/></div></Section>
  if (section === 'progress') return <Section title="Student Progress" description="Sample progress summaries for assigned students."><StudentTable query={query}/></Section>
  if (section === 'communication') return <Section title="Communication" description="Send a local demonstration message."><form className="workspace-form" onSubmit={(event) => { event.preventDefault(); setNotice('Demo message saved locally.') }}><label>Student<textarea required placeholder="Write a mentorship message…" minLength="8"/></label><button className="button button-solid" type="submit">Send demo message <ArrowRight size={15}/></button></form></Section>
  if (section === 'notifications') return <Section title="Notifications"><div className="role-feed"><article className="role-feed-item unread"><Bell size={18}/><div><strong>Student check-in due</strong><p>Three monthly check-ins are due this week.</p></div></article><article className="role-feed-item"><Bell size={18}/><div><strong>Mentor session reminder</strong><p>Your leadership cohort meets Friday.</p></div></article></div></Section>
  return null
}

function AdminView({ section, query, setQuery, setNotice }) {
  if (section === 'overview') return <><div className="dash-welcome admin-welcome"><div><span className="welcome-badge"><ShieldCheck size={15}/> ADMINISTRATION</span><h2>Platform overview.</h2><p>Monitor users, mentors, participation, and account status using demonstration data.</p></div></div><div className="metric-grid"><Metric label="Registered users" value="8,420" detail="+240 this month" icon={UsersRound}/><Metric label="Students" value="7,180" detail="Across 24 institutions" icon={GraduationCap}/><Metric label="Mentors" value="326" detail="84 active this week" icon={ShieldCheck}/></div><div className="dashboard-columns"><article className="dash-panel progress-panel"><PanelTitle kicker="PARTICIPATION" title="Platform activity"/><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={impactData}><CartesianGrid strokeDasharray="3 5" vertical={false} stroke="#F5EBDD"/><XAxis dataKey="month" axisLine={false} tickLine={false}/><YAxis axisLine={false} tickLine={false}/><Tooltip/><Area type="monotone" dataKey="learners" stroke="#80602B" fill="#F5EBDD"/></AreaChart></ResponsiveContainer></div></article><article className="dash-panel"><PanelTitle kicker="ACCOUNT STATUS" title="Administration queue"/><ListRow title="Review 3 mentor applications" detail="Pending verification"/><ListRow title="Verify 12 student profiles" detail="New registrations"/><ListRow title="Export monthly report" detail="Ready for review"/></article></div></>
  if (section === 'users' || section === 'students' || section === 'mentors') return <Section title={section === 'users' ? 'User Management' : section === 'students' ? 'Student Management' : 'Mentor Management'} description="Search and review demonstration accounts."><SearchBox value={query} onChange={setQuery} placeholder="Search accounts"/><StudentTable query={query}/><div className="workspace-note"><ShieldCheck size={18}/><p>Account actions are demonstration controls only. No real account changes are sent to a server.</p></div></Section>
  if (section === 'statistics') return <Section title="Platform Statistics" description="Anonymized sample platform indicators."><div className="metric-grid"><Metric label="Learning access" value="+24%" detail="Participation change" icon={GraduationCap}/><Metric label="Saved opportunities" value="1,208" detail="Across all categories" icon={BriefcaseBusiness}/><Metric label="Support matches" value="67" detail="Demo monthly matches" icon={ShieldCheck}/></div></Section>
  if (section === 'settings') return <Section title="Account Management" description="Demonstration account settings."><div className="workspace-card-grid"><article className="workspace-card"><h3>Email preferences</h3><p>Manage local notification preferences.</p><button className="button button-soft" onClick={() => setNotice('Notification preference saved locally.')}>Save preference</button></article><article className="workspace-card"><h3>Password</h3><p>Password changes require a connected authentication backend.</p><button className="button button-soft" onClick={() => setNotice('No real password was changed.')}>Demo change password</button></article></div></Section>
  return null
}

function Section({ title, description, action, children }) { return <section className="role-section"><header className="workspace-section-heading"><div><span className="section-kicker">SAFEHER DEMO</span><h2>{title}</h2>{description && <p>{description}</p>}</div>{action}</header>{children}</section> }
function PanelTitle({ kicker, title }) { return <div className="panel-heading"><div><span className="section-kicker">{kicker}</span><h3>{title}</h3></div></div> }
function Metric({ label, value, detail, icon: Icon }) { return <article className="metric-card"><span className="metric-icon metric-amber"><Icon size={18}/></span><div><span className="metric-label">{label}</span><strong>{value}</strong><small>{detail}</small></div></article> }
function CourseCard({ title, detail, progress }) { return <article className="workspace-card"><span className="card-icon"><GraduationCap size={20}/></span><h3>{title}</h3><p>{detail}</p><div className="progress-track"><i style={{ width: `${progress}%` }}/></div><Link className="button button-soft" to="/module/academy/catalog">Open course <ArrowRight size={15}/></Link></article> }
function MentorCard({ name, field, progress, onBook }) { return <article className="workspace-card"><span className="profile-initials">{name.split(' ').map((part) => part[0]).join('')}</span><h3>{name}</h3><p>{field}</p><div className="card-meta"><span>Mentorship progress</span><strong>{progress}</strong></div><div className="card-actions"><Link className="button button-soft" to="/module/community/mentors"><MessageCircle size={15}/> Open communication</Link><button className="button button-soft" onClick={onBook}><CalendarDays size={15}/> Book demo appointment</button></div></article> }
function MentorPlan({ title, detail }) { return <article className="workspace-card"><span className="card-icon"><UsersRound size={20}/></span><h3>{title}</h3><p>{detail}</p><button className="button button-soft">View plan <ChevronRight size={15}/></button></article> }
function ListRow({ title, detail }) { return <div className="task-row"><span className="task-check"><Check size={12}/></span><div><strong>{title}</strong><small>{detail}</small></div></div> }
function Empty({ text }) { return <div className="workspace-empty"><Search size={22}/><strong>No results</strong><p>{text}</p></div> }
function SearchBox({ value, onChange, placeholder }) { return <label className="workspace-search"><Search size={18}/><input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder}/></label> }
function TableHeader() { return <div className="role-table-row role-table-head"><strong>Opportunity</strong><strong>Status</strong><strong>Progress</strong></div> }
function StudentTable({ query }) {
  const students = [{ name: 'Hana Mekonnen', program: 'Computer Science', progress: '72%' }, { name: 'Mimi Tesfaye', program: 'Engineering', progress: '58%' }, { name: 'Sara Alem', program: 'Public Health', progress: '84%' }].filter((item) => `${item.name} ${item.program}`.toLowerCase().includes(query.toLowerCase()))
  return <div className="role-table"><div className="role-table-row role-table-head"><strong>Student</strong><strong>Program</strong><strong>Progress</strong></div>{students.map((item) => <div className="role-table-row" key={item.name}><strong>{item.name}</strong><span>{item.program}</span><span>{item.progress}</span></div>)}</div>
}
