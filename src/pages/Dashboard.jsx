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
  const roleName = normalizedRole === 'mentor' ? t('mentor') : t('user')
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
    setNotice('profileUpdatedNotice')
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
      <header className="dashboard-header"><div><span className="section-kicker">{t(normalizedRole === 'mentor' ? 'mentorSpace' : 'userSpace')}</span><h1>{t('hello')}, {user?.name?.split(' ')[0] || roleName}</h1><p>{t('hereToday')}</p></div><div className="dashboard-header-actions"><button className="icon-btn" aria-label={t('notifications')} onClick={() => setSection('notifications')}><Bell size={18}/>{notifications.some((item) => item.unread) && <i/>}</button><span className="avatar dashboard-avatar">{user?.name?.[0]?.toUpperCase() || roleName[0]}</span></div></header>
      {editing && <div className="profile-edit-modal" role="dialog" aria-modal="true"><form onSubmit={saveProfile}><button type="button" className="modal-close icon-btn" aria-label={t('close')} onClick={() => setEditing(false)}><X size={18}/></button><span className="section-kicker">{t('profile')}</span><h2>{t('editProfile')}</h2><label>{t('fullName')}<input name="name" defaultValue={user?.name || ''} required/></label><label>{t('email')}<input name="email" type="email" defaultValue={user?.email || ''} required/></label><label>{t('phone')}<input name="phone" type="tel" defaultValue={user?.phone || ''} required/></label><div className="profile-role"><ShieldCheck size={16}/><span>{t('accountType')}</span><strong>{roleName}</strong></div><button className="button button-solid" type="submit"><Check size={16}/> {t('saveChanges')}</button></form></div>}

      {normalizedRole === 'user' && <StudentView section={section} savedItems={savedItems} toggleSavedItem={toggleSavedItem} applications={applications} setApplications={setApplications} notifications={notifications} setNotifications={setNotifications} query={query} setQuery={setQuery} appointments={appointments} setAppointments={setAppointments}/>}
      {normalizedRole === 'mentor' && <MentorView section={section} query={query} setQuery={setQuery} setNotice={setNotice}/>}
      <p className="dashboard-disclaimer">{t('demoWorkspaceDisclaimer')}</p>
    </div>
  </section>
}

function StudentView({ section, savedItems, toggleSavedItem, applications, setApplications, notifications, setNotifications, query, setQuery, appointments, setAppointments }) {
  const { t, language } = useApp()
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
  if (section === 'overview') return <><div className="dash-welcome"><div><span className="welcome-badge"><GraduationCap size={15}/> {t('studentJourneyLabel')}</span><h2>{t('learningToday')}</h2><p>{t('studentOverviewText')}</p><Link to="/module/academy" className="button button-solid">{t('continueLearning')} <ArrowRight size={16}/></Link></div></div><div className="metric-grid"><Metric label={t('courses')} value="3" detail={`${t('completed')} 1 · ${t('ongoing')} 2`} icon={GraduationCap}/><Metric label={t('applications')} value={String(applications.length)} detail={t('activeSubmissionDetail')} icon={BriefcaseBusiness}/><Metric label={t('saved')} value={String(savedItems.length)} detail={t('opportunitiesSaved')} icon={Bookmark}/></div><div className="dashboard-columns"><article className="dash-panel progress-panel"><PanelTitle kicker={t('learningMomentum')} title={t('progressOverview')}/><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={impactData}><defs><linearGradient id="student-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#D99A24" stopOpacity=".24"/><stop offset="100%" stopColor="#D99A24" stopOpacity="0"/></linearGradient></defs><CartesianGrid strokeDasharray="3 5" vertical={false} stroke="#F5EBDD"/><XAxis dataKey="month" axisLine={false} tickLine={false}/><YAxis axisLine={false} tickLine={false}/><Tooltip/><Area type="monotone" dataKey="learners" stroke="#D99A24" fill="url(#student-fill)"/></AreaChart></ResponsiveContainer></div></article><article className="dash-panel"><PanelTitle kicker={t('nextSteps')} title={t('keepRhythm')}/><ListRow title={t('finishLeadership')} detail={t('lessonsRemaining')}/><ListRow title={t('reviewFellowship')} detail={`${t('deadline')} Mar 28`}/><ListRow title={t('messageMentor')} detail={t('monthlyCheckin')}/></article></div></>
  if (section === 'courses') return <Section title={t('myCourses')} description={t('courseDescription')}><div className="workspace-card-grid"><CourseCard title={t('finishLeadership')} detail={`${t('ongoing')} · 68%`} progress={68}/><CourseCard title={t('digitalSkills')} detail={`${t('ongoing')} · 42%`} progress={42}/><CourseCard title={t('financialConfidence')} detail={`${t('completed')} · 100%`} progress={100}/></div></Section>
  if (section === 'ai') return <Section title={t('aiAssistant')} description={t('assistantDisclaimer')}><div className="ai-chat-panel"><div className="ai-chat-history" aria-live="polite">{aiMessages.map((item) => <article className={`ai-message ${item.sender}`} key={item.id}><span>{item.sender === 'assistant' ? 'SafeHer Assistant' : t('you')}</span><p>{item.text}</p></article>)}</div>{aiLoading && <p className="workspace-inline-notice">{t('preparingResponse')}</p>}<form className="conversation-compose" onSubmit={sendAI}><input value={aiDraft} onChange={(event) => setAiDraft(event.target.value)} maxLength="500" placeholder={t('assistantPlaceholder')} disabled={aiLoading}/><button className="comment-send" disabled={aiLoading} aria-label={t('sendMessage')}><Send size={16}/></button></form></div></Section>
  if (section === 'applications') return <><Section title={t('myApplications')} description={t('applicationsDescription')}><SearchBox value={query} onChange={setQuery} placeholder={t('searchApplications')}/><div className="role-table"><TableHeader/><>{applications.filter((item) => item.title.toLowerCase().includes(query.toLowerCase())).map((item) => <div className="role-table-row" key={item.id}><strong>{item.title}</strong><span className="status-pill">{t(item.status)}</span><span>{item.progress}%</span></div>)}</></div>{applications.length === 0 && <Empty text={t('noApplications')}/>}</Section>{scholarshipApplications.length > 0 && <Section title={t('scholarshipHistory')} description={t('localSubmissions')}><div className="workspace-card-grid">{scholarshipApplications.map((item) => <article className="workspace-card" key={item.id}><span className="sample-tag">{t(item.status)}</span><h3>{item.title}</h3><p>{t(item.category)}</p><div className="card-meta"><span>{item.documentName || t('noDocument')}</span><span>{item.created}</span></div></article>)}</div></Section>}</>
  if (section === 'scholarships') return <><Section title={t('myScholarships')} description={t('scholarshipSubmitDescription')}><form className="workspace-form" onSubmit={(event) => { event.preventDefault(); const data = new FormData(event.currentTarget); const file = data.get('document'); const title = String(data.get('title') || '').trim(); if (title.length < 3) { setApplicationMessage('enterScholarshipTitle'); return } const next = { id: `app-${Date.now()}`, title, category: String(data.get('category')), documentName: file?.name || '', status: 'Submitted locally', created: new Date().toLocaleString() }; setScholarshipApplications([next, ...scholarshipApplications]); setApplications([{ id: Date.now(), title, status: 'Submitted locally', progress: 100 }, ...applications]); setApplicationMessage('applicationSavedNotice'); event.currentTarget.reset() }}><label>{t('scholarshipTitle')}<input name="title" required minLength="3" placeholder={t('scholarshipNamePlaceholder')}/></label><label>{t('categoryLabel')}<select name="category">{['Scholarship', 'Fellowship', 'Exchange', 'Internship'].map((category) => <option key={category} value={category}>{t(category)}</option>)}</select></label><label>{t('supportingDocument')}<input name="document" type="file" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"/></label><p className="workspace-note-text">{t('localFileNotice')}</p><button className="button button-solid" type="submit"><Upload size={16}/> {t('saveApplication')}</button></form>{applicationMessage && <p className="workspace-inline-notice" role="status">{t(applicationMessage)}</p>}</Section><Section title={t('availableScholarships')} description={t('browseSampleOpportunities')}><div className="workspace-card-grid">{opportunities.map((item) => <article className="workspace-card" key={item.title}><span className="sample-tag">{t(item.tag)}</span><h3>{t(item.title)}</h3><p>{t(item.type)} · {t(item.place)}</p><div className="card-meta"><span>{item.deadline}</span></div><Link className="button button-soft" to="/module/opportunities/browse">{t('viewDetails')} <ArrowRight size={15}/></Link></article>)}</div></Section></>
  if (section === 'mentors') return <Section title={t('myMentors')} description={t('mentorSearchDescription')}><div className="workspace-card-grid"><MentorCard name="Selam Wondimu" field={t('leadershipCareers')} progress="60%" onBook={() => setAppointments([...appointments, { id: `apt-${Date.now()}`, mentor: 'Selam Wondimu', date: t('nextAvailable'), status: t('requestedLocally') }])}/><MentorCard name="Liya Tesfaye" field={t('stemPathways')} progress="45%" onBook={() => setAppointments([...appointments, { id: `apt-${Date.now()}`, mentor: 'Liya Tesfaye', date: t('nextAvailable'), status: t('requestedLocally') }])}/></div>{appointments.length > 0 && <Section title={t('appointmentHistory')} description={t('localBookingStatus')}><div className="role-table"><div className="role-table-row role-table-head"><strong>{t('mentorLabel')}</strong><strong>{t('schedule')}</strong><strong>{t('status')}</strong></div>{appointments.map((item) => <div className="role-table-row" key={item.id}><strong>{item.mentor}</strong><span>{item.date}</span><span className="status-pill">{t(item.status)}</span></div>)}</div></Section>}</Section>
  if (section === 'saved') return <Section title={t('savedOpportunities')} description={t('savedDescription')}><div className="workspace-card-grid">{savedItems.length ? savedItems.map((item) => <article className="workspace-card" key={item}><span className="card-icon"><Bookmark size={20}/></span><h3>{t(item)}</h3><button className="button button-soft" onClick={() => toggleSavedItem(item)}>{t('remove')} <X size={14}/></button></article>) : <Empty text={t('noSavedOpportunities')}/>}</div></Section>
  if (section === 'notifications') return <Section title={t('notifications')} description={t('notificationsDescription')} action={<button className="button button-soft" onClick={() => setNotifications(notifications.map((item) => ({ ...item, unread: false })))}>{t('markAllRead')}</button>}><div className="role-feed">{notifications.map((item) => <article className={item.unread ? 'role-feed-item unread' : 'role-feed-item'} key={item.id}><Bell size={18}/><div><strong>{t(item.title)}</strong><p>{t(item.text)}</p></div></article>)}</div></Section>
  return null
}

function MentorView({ section, query, setQuery, setNotice }) {
  const { t } = useApp()
  if (section === 'overview') return <><div className="dash-welcome mentor-welcome"><div><span className="welcome-badge"><UsersRound size={15}/> {t('mentorWorkspace')}</span><h2>{t('guideNextStep')}</h2><p>{t('mentorOverviewDescription')}</p></div></div><div className="metric-grid"><Metric label={t('activeStudents')} value="12" detail={t('checkinsDue')} icon={UsersRound}/><Metric label={t('mentorships')} value="8" detail={t('acrossPathways')} icon={GraduationCap}/><Metric label={t('unreadMessages')} value="5" detail={t('awaitingResponse')} icon={MessageCircle}/></div></>
  if (section === 'students') return <Section title={t('students')} description={t('studentsAssigned')}><SearchBox value={query} onChange={setQuery} placeholder={t('searchStudents')}/><StudentTable query={query}/></Section>
  if (section === 'mentorships') return <Section title={t('assignedMentorships')} description={t('currentMentorships')}><div className="workspace-card-grid"><MentorPlan title={t('stemCareerPathway')} detail={t('monthlyCheckinDetail')}/><MentorPlan title={t('leadershipCohort')} detail={t('weeklySessionDetail')}/></div></Section>
  if (section === 'progress') return <Section title={t('studentProgress')} description={t('sampleProgress')}><StudentTable query={query}/></Section>
  if (section === 'communication') return <Section title={t('communication')} description={t('localMessageDescription')}><form className="workspace-form" onSubmit={(event) => { event.preventDefault(); setNotice('savedMessageNotice') }}><label>{t('students')}<textarea required placeholder={t('writeMentorship')} minLength="8"/></label><button className="button button-solid" type="submit">{t('sendDemoMessage')} <ArrowRight size={15}/></button></form></Section>
  if (section === 'notifications') return <Section title={t('notifications')}><div className="role-feed"><article className="role-feed-item unread"><Bell size={18}/><div><strong>{t('studentCheckinDue')}</strong><p>{t('monthlyCheckinsDue')}</p></div></article><article className="role-feed-item"><Bell size={18}/><div><strong>{t('sessionReminder')}</strong><p>{t('cohortFriday')}</p></div></article></div></Section>
  return null
}

function AdminView({ section, query, setQuery, setNotice }) {
  const { t } = useApp()
  if (section === 'overview') return <><div className="dash-welcome admin-welcome"><div><span className="welcome-badge"><ShieldCheck size={15}/> {t('adminSpaceTitle')}</span><h2>{t('adminPlatformOverview')}</h2><p>{t('adminOverviewDescription')}</p></div></div><div className="metric-grid"><Metric label={t('registeredUsers')} value="8,420" detail="+240 this month" icon={UsersRound}/><Metric label={t('students')} value="7,180" detail={t('studentsAcrossInstitutions')} icon={GraduationCap}/><Metric label={t('mentors')} value="326" detail={t('mentorsActiveThisWeek')} icon={ShieldCheck}/></div><div className="dashboard-columns"><article className="dash-panel progress-panel"><PanelTitle kicker={t('participation')} title={t('platformActivity')}/><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={impactData}><CartesianGrid strokeDasharray="3 5" vertical={false} stroke="#F5EBDD"/><XAxis dataKey="month" axisLine={false} tickLine={false}/><YAxis axisLine={false} tickLine={false}/><Tooltip/><Area type="monotone" dataKey="learners" stroke="#80602B" fill="#F5EBDD"/></AreaChart></ResponsiveContainer></div></article><article className="dash-panel"><PanelTitle kicker={t('accountStatus')} title={t('administrationQueue')}/><ListRow title={t('reviewMentorApplications')} detail={t('pendingVerification')}/><ListRow title={t('verifyStudentProfiles')} detail={t('newRegistrations')}/><ListRow title={t('exportMonthlyReport')} detail={t('readyForReview')}/></article></div></>
  if (section === 'users' || section === 'students' || section === 'mentors') return <Section title={t(section === 'users' ? 'userManagement' : section === 'students' ? 'students' : 'mentorManagement')} description={t('searchAccounts')}><SearchBox value={query} onChange={setQuery} placeholder={t('searchAccounts')}/><StudentTable query={query}/><div className="workspace-note"><ShieldCheck size={18}/><p>{t('accountActionsNotice')}</p></div></Section>
  if (section === 'statistics') return <Section title={t('platformStatistics')} description={t('anonymizedIndicators')}><div className="metric-grid"><Metric label={t('learningAccess')} value="+24%" detail={t('participationChange')} icon={GraduationCap}/><Metric label={t('savedOpportunityCount')} value="1,208" detail={t('acrossCategories')} icon={BriefcaseBusiness}/><Metric label={t('supportMatches')} value="67" detail={t('demoMonthlyMatches')} icon={ShieldCheck}/></div></Section>
  if (section === 'settings') return <Section title={t('accountManagement')} description={t('accountSettingsDescription')}><div className="workspace-card-grid"><article className="workspace-card"><h3>{t('emailPreferences')}</h3><p>{t('notificationPreferences')}</p><button className="button button-soft" onClick={() => setNotice('preferenceSavedNotice')}>{t('savePreference')}</button></article><article className="workspace-card"><h3>{t('password')}</h3><p>{t('passwordChangesBackend')}</p><button className="button button-soft" onClick={() => setNotice('noPasswordChanged')}>{t('demoChangePassword')}</button></article></div></Section>
  return null
}

function Section({ title, description, action, children }) { const { t } = useApp(); return <section className="role-section"><header className="workspace-section-heading"><div><span className="section-kicker">{t('safeherDemo')}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>{action}</header>{children}</section> }
function PanelTitle({ kicker, title }) { return <div className="panel-heading"><div><span className="section-kicker">{kicker}</span><h3>{title}</h3></div></div> }
function Metric({ label, value, detail, icon: Icon }) { return <article className="metric-card"><span className="metric-icon metric-amber"><Icon size={18}/></span><div><span className="metric-label">{label}</span><strong>{value}</strong><small>{detail}</small></div></article> }
function CourseCard({ title, detail, progress }) { const { t } = useApp(); return <article className="workspace-card"><span className="card-icon"><GraduationCap size={20}/></span><h3>{title}</h3><p>{detail}</p><div className="progress-track"><i style={{ width: `${progress}%` }}/></div><Link className="button button-soft" to="/module/academy/catalog">{t('openCourse')} <ArrowRight size={15}/></Link></article> }
function MentorCard({ name, field, progress, onBook }) { const { t } = useApp(); return <article className="workspace-card"><span className="profile-initials">{name.split(' ').map((part) => part[0]).join('')}</span><h3>{name}</h3><p>{field}</p><div className="card-meta"><span>{t('mentorshipProgress')}</span><strong>{progress}</strong></div><div className="card-actions"><Link className="button button-soft" to="/module/community/mentors"><MessageCircle size={15}/> {t('openCommunication')}</Link><button className="button button-soft" onClick={onBook}><CalendarDays size={15}/> {t('bookDemoAppointment')}</button></div></article> }
function MentorPlan({ title, detail }) { const { t } = useApp(); return <article className="workspace-card"><span className="card-icon"><UsersRound size={20}/></span><h3>{title}</h3><p>{detail}</p><button className="button button-soft">{t('viewPlan')} <ChevronRight size={15}/></button></article> }
function ListRow({ title, detail }) { return <div className="task-row"><span className="task-check"><Check size={12}/></span><div><strong>{title}</strong><small>{detail}</small></div></div> }
function Empty({ text }) { const { t } = useApp(); return <div className="workspace-empty"><Search size={22}/><strong>{t('noResultsLabel')}</strong><p>{text}</p></div> }
function SearchBox({ value, onChange, placeholder }) { return <label className="workspace-search"><Search size={18}/><input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder}/></label> }
function TableHeader() { const { t } = useApp(); return <div className="role-table-row role-table-head"><strong>{t('opportunity')}</strong><strong>{t('status')}</strong><strong>{t('progressLabel')}</strong></div> }
function StudentTable({ query }) {
  const students = [{ name: 'Hana Mekonnen', program: 'Computer Science', progress: '72%' }, { name: 'Mimi Tesfaye', program: 'Engineering', progress: '58%' }, { name: 'Sara Alem', program: 'Public Health', progress: '84%' }].filter((item) => `${item.name} ${item.program}`.toLowerCase().includes(query.toLowerCase()))
  const { t } = useApp()
  return <div className="role-table"><div className="role-table-row role-table-head"><strong>{t('tableStudent')}</strong><strong>{t('tableProgram')}</strong><strong>{t('progressLabel')}</strong></div>{students.map((item) => <div className="role-table-row" key={item.name}><strong>{item.name}</strong><span>{item.program}</span><span>{item.progress}</span></div>)}</div>
}
