import { Activity, BookOpen, GraduationCap, LayoutDashboard, Settings, ShieldCheck, UsersRound } from 'lucide-react'
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import DashboardShell from '../shared/components/DashboardShell.jsx'
import ActorFeaturePage from '../shared/components/ActorFeaturePage.jsx'
import LanguageSelect from '../components/LanguageSelect.jsx'

const features = [
  { path: 'overview', label: 'adminOverview', icon: LayoutDashboard },
  { path: 'users', label: 'userManagement', icon: UsersRound },
  { path: 'mentors', label: 'mentorManagement', icon: GraduationCap },
  { path: 'scholarships', label: 'scholarshipManagement', icon: ShieldCheck },
  { path: 'community', label: 'communityManagement', icon: Activity },
  { path: 'academic', label: 'academicContent', icon: BookOpen },
  { path: 'reports', label: 'reportsSupport', icon: ShieldCheck },
  { path: 'settings', label: 'systemSettings', icon: Settings },
]

export default function AdminDashboard() {
  const { user } = useApp()
  if (!user) return <Navigate to="/auth" replace/>
  if (user.role !== 'administrator') return <Navigate to={user.role === 'mentor' ? '/mentor/dashboard/overview' : '/user/dashboard/overview'} replace/>
  return <DashboardShell roleLabel="Administrator" basePath="/admin/dashboard" items={features}>
    <Routes>
      <Route index element={<Navigate to="overview" replace/>}/>
      <Route path="overview" element={<AdminOverview/>}/>
      <Route path="users" element={<ActorFeaturePage storageKey="safeher-admin-users" title="User Management" description="Search, edit, activate, suspend, or delete local demo users and review account activity." responsibilities="Manage demo accounts, statuses, profiles, registration history, and activity history." seed={seedUsers} fields={[{ name:'name', label:'Full name', required:true }, { name:'email', label:'Email', type:'email', required:true }, { name:'category', label:'Account role', type:'select', options:['Student','Mentor'] }]} statusOptions={['Active','Suspended','Pending']}/>}/>
      <Route path="mentors" element={<ActorFeaturePage storageKey="safeher-admin-mentors" title="Mentor Management" description="Review mentor applications, qualifications, availability, approvals, and rejection history." responsibilities="Approve or reject applications and manage approved mentor availability." seed={seedMentors} fields={[{ name:'name', label:'Mentor name', required:true }, { name:'title', label:'Expertise', required:true }, { name:'description', label:'Qualifications', type:'textarea', required:true }]} statusOptions={['Pending','Approved','Rejected','Information Requested']}/>}/>
      <Route path="scholarships" element={<ActorFeaturePage storageKey="safeher-admin-scholarships-v2" title="Scholarship Management" description="Create, edit, publish, and remove frontend demo scholarship listings." responsibilities="Manage deadlines, eligibility, categories, official links, publishing, and scholarship history." seed={seedScholarships} fields={[{ name:'title', label:'Scholarship title', required:true }, { name:'category', label:'Category', type:'select', options:['Scholarship','Fellowship','Internship','Exchange'] }, { name:'deadline', label:'Application deadline', type:'date', required:true }, { name:'description', label:'Eligibility and description', type:'textarea', required:true }]} statusOptions={['Published','Draft','Closed']}/>}/>
      <Route path="community" element={<ActorFeaturePage storageKey="safeher-admin-community" title="Community Management" description="Manage community groups, membership, posts, reports, announcements, and moderation history." responsibilities="Create groups, review reports, hide or restore content, and maintain community guidelines." seed={seedCommunity} fields={[{ name:'title', label:'Group or announcement title', required:true }, { name:'category', label:'Content type', type:'select', options:['Community Group','Announcement','Reported Post'] }, { name:'description', label:'Details', type:'textarea', required:true }]} statusOptions={['Active','Reported','Hidden','Resolved']}/>}/>
      <Route path="academic" element={<ActorFeaturePage storageKey="safeher-admin-academic" title="Academic Content Management" description="Manage demo PDFs, tutorials, videos, departments, publishing, and usage records." responsibilities="Add and edit local resource records, publish content, categorize it, and review usage." seed={seedAcademic} fields={[{ name:'title', label:'Resource title', required:true }, { name:'category', label:'Department or subject', required:true }, { name:'description', label:'Resource description', type:'textarea', required:true }, { name:'resourceUrl', label:'Demo resource link', type:'url', placeholder:'https://example.com/sample-resource' }]} statusOptions={['Published','Draft','Archived']}/>}/>
      <Route path="reports" element={<ActorFeaturePage storageKey="safeher-admin-support" title="Reports & Support Management" description="Review confidential demo support requests and maintain assignment, status, notes, and history." responsibilities="Assign responsible staff, update requests, add internal notes, and review unresolved cases." seed={seedSupport} fields={[{ name:'title', label:'Request reference or summary', required:true }, { name:'category', label:'Category', type:'select', options:['Safety','Academic','Technical','Other'] }, { name:'description', label:'Private demo description', type:'textarea', required:true }]} statusOptions={['Unresolved','Assigned','Resolved']}/>}/>
      <Route path="settings" element={<><LanguageSettings/><ActorFeaturePage storageKey="safeher-admin-settings" title="Settings & Analytics" description="Configure demo display settings, languages, notifications, exports, and administrative history." responsibilities="Change frontend preferences, review demo analytics, and export available local CSV data." seed={seedSettings} fields={[{ name:'title', label:'Setting name', required:true }, { name:'category', label:'Setting category', type:'select', options:['Display','Language','Notifications','Analytics'] }, { name:'description', label:'Setting value or policy', required:true }]} statusOptions={['Enabled','Disabled','Configured']}/></>}/>
      <Route path="*" element={<Navigate to="overview" replace/>}/>
    </Routes>
  </DashboardShell>
}

function AdminOverview() {
  const { t } = useApp()
  const users = JSON.parse(localStorage.getItem('safeher-demo-accounts') || '[]')
  const mentors = JSON.parse(localStorage.getItem('safeher-admin-mentors') || '[]')
  const scholarships = JSON.parse(localStorage.getItem('safeher-admin-scholarships-v2') || '[]')
  const support = JSON.parse(localStorage.getItem('safeher-admin-support') || '[]')
  return <section className="actor-feature"><header className="actor-feature-heading"><div><span className="section-kicker">{t('ADMINISTRATION')}</span><h1>{t('Dashboard Overview')}</h1><p>{t('Admin overview description')}</p></div></header><div className="actor-metrics"><article><UsersRound/><strong>{users.length}</strong><span>{t('Registered demo users')}</span></article><article><GraduationCap/><strong>{mentors.filter((item) => item.status === 'Approved').length}</strong><span>{t('Approved mentors')}</span></article><article><ShieldCheck/><strong>{scholarships.filter((item) => item.status === 'Published').length}</strong><span>{t('Published scholarships')}</span></article><article><Activity/><strong>{support.filter((item) => item.status !== 'Resolved').length}</strong><span>{t('Unresolved requests')}</span></article></div><article className="actor-panel"><h2>{t('Recent platform activity')}</h2><div className="actor-activity"><p><b>{t('Demo data')}</b> — {t('Changes persist only in this browser.')}</p><p><b>{t('Accounts')}</b> — {t('{count} registered demo account(s).', { count: users.length })}</p><p><b>{t('Support')}</b> — {t('{count} local support record(s).', { count: support.length })}</p></div></article></section>
}

function LanguageSettings() {
  const { t } = useApp()
  return <section className="actor-feature language-settings">
    <header className="actor-feature-heading">
      <div><span className="section-kicker">{t('admin')}</span><h2>{t('languageSettings')}</h2><p>{t('languageSettingsDescription')}</p></div>
      <LanguageSelect/>
    </header>
  </section>
}

const seedUsers = [{ id:'demo-user-1', name:'Hana Mekonnen', email:'hana@example.com', category:'Student', status:'Active', history:['Registration demo record'] }, { id:'demo-user-2', name:'Liya Tadesse', email:'liya@example.com', category:'Mentor', status:'Pending', history:['Application pending'] }]
const seedMentors = [{ id:'demo-mentor-1', name:'Marta Kebede', title:'Digital skills', description:'Information technology educator and peer mentor.', status:'Pending', history:['Application submitted'] }, { id:'demo-mentor-2', name:'Saba Mekonnen', title:'Engineering leadership', description:'Engineering guidance and study planning.', status:'Approved', history:['Approved locally'] }]
const seedScholarships = [{ id:'demo-scholarship-1', title:'Women in STEM Fellowship', category:'Fellowship', deadline:'2027-03-28', description:'Fictional sample fellowship for frontend demonstration.', status:'Published', history:['Published locally'] }]
const seedCommunity = [{ id:'demo-community-1', title:'Accessible learning technologies', category:'Community Group', description:'Student-led accessible learning discussion.', status:'Active', history:['Group created'] }]
const seedAcademic = [{ id:'demo-academic-1', title:'Programming fundamentals', category:'Computer Science', description:'Revision PDF and practice tutorial record.', status:'Published', history:['Resource published'] }]
const seedSupport = [{ id:'demo-support-1', title:'SAFE-2027-001', category:'Academic', description:'Private demo request. Sensitive details are not shared publicly.', status:'Unresolved', history:['Request created locally'] }]
const seedSettings = [{ id:'demo-setting-1', title:'Supported interface languages', category:'Language', description:'Choose from the interface languages available in the language selector.', status:'Configured', history:['Default demo configuration'] }]
