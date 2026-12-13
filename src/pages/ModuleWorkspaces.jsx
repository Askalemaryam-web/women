import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ArrowDownToLine, ArrowRight, Award, Ban, Bookmark, BookOpen, BriefcaseBusiness, CalendarDays, CheckCircle2, ChevronRight, Clock3, Download, FileText, GraduationCap, Heart, Lightbulb, MapPin, MessageCircle, Navigation, Phone, Play, Plus, Printer, Search, Send, ShieldAlert, ShieldCheck, Siren, Trash2, UsersRound, Video, X } from 'lucide-react'
import { academyCourses, competitions, courses, departments, institutionData, jobs, materials, regionalData, researchGroups, scholarships, students, studyGroups, tutors, universities, universityCompareData } from '../data/platformData.js'
import { useApp } from '../context/AppContext.jsx'
import useStoredState from '../hooks/useStoredState.js'

const tabSets = {
  learning: [['overview', 'Overview'], ['courses', 'Courses'], ['materials', 'Study materials'], ['tutors', 'Tutors'], ['groups', 'Study groups'], ['progress', 'My progress']],
  community: [['feed', 'Community feed'], ['messages', 'Messages'], ['students', 'Students'], ['departments', 'Department communities'], ['research', 'Research groups'], ['rooms', 'Collaboration rooms'], ['mentors', 'Mentors']],
  opportunities: [['browse', 'Discover'], ['saved', 'Saved'], ['preparation', 'Application prep']],
  innovation: [['overview', 'Innovation hub'], ['ideas', 'Submit an idea'], ['competitions', 'Competitions'], ['tutorials', 'Startup resources'], ['funding', 'Funding & mentors']],
  safety: [['report', 'Incident report'], ['sos', 'Emergency SOS'], ['contacts', 'Trusted contacts'], ['location', 'Location sharing'], ['checkin', 'Safety check-in'], ['track', 'Track report'], ['education', 'Safety education'], ['referrals', 'Support directory']],
  academy: [['catalog', 'Course catalog'], ['progress', 'My learning'], ['certificates', 'Certificates']],
  careers: [['jobs', 'Jobs & internships'], ['saved', 'Saved jobs'], ['cv', 'CV builder'], ['portfolio', 'Portfolio'], ['guidance', 'Career guidance']],
  institutions: [['overview', 'Overview'], ['compare', 'University comparison'], ['regional', 'Regional view'], ['export', 'Export reports']],
}

const seedPosts = [
  { id: 'post-a', author: 'Hana M.', university: 'Hawassa University', time: '2 hours ago', text: 'Our study circle finished the first round of revision together. Sharing questions made the difficult parts feel much more manageable.', likes: 18, liked: false, comments: ['Well done, Hana!', 'Can I join the next session?'] },
  { id: 'post-b', author: 'Mimi T.', university: 'Addis Ababa University', time: 'Yesterday', text: 'Looking for two collaborators interested in accessible learning tools for campus. We are sketching ideas this Friday.', likes: 12, liked: false, comments: ['Interested in helping with research.'] },
]

export default function ModuleWorkspaces({ id, view = 'overview', itemId }) {
  if (id === 'learning') return <LearningWorkspace view={view} itemId={itemId}/>
  if (id === 'community') return <CommunityWorkspace view={view} itemId={itemId}/>
  if (id === 'opportunities') return <OpportunityWorkspace view={view} itemId={itemId}/>
  if (id === 'innovation') return <InnovationWorkspace view={view}/>
  if (id === 'safety') return <SafetyWorkspace view={view}/>
  if (id === 'academy') return <AcademyWorkspace view={view} itemId={itemId}/>
  if (id === 'careers') return <CareerWorkspace view={view}/>
  if (id === 'institutions') return <InstitutionWorkspace view={view}/>
  return <LearningWorkspace view="overview"/>
}

function WorkspaceTabs({ id, view, items = tabSets[id] }) {
  const { t, language } = useApp()
  const amLabels = {
    'Community feed': 'የማህበረሰብ ፍላጎት', Messages: 'መልዕክቶች', Students: 'ተማሪዎች', 'Department communities': 'የዲፓርትመንት ማህበረሰቦች', 'Research groups': 'የጥናት ቡድኖች', 'Collaboration rooms': 'የትብብር ክፍሎች', Mentors: 'አማካሪዎች',
    'Incident report': 'ክስተት ሪፖርት', 'Emergency SOS': 'የአደጋ ጊዜ SOS', 'Trusted contacts': 'የታመኑ እውቂያዎች', 'Location sharing': 'የአካባቢ መጋራት', 'Safety check-in': 'የደህንነት ምርመራ', 'Track report': 'ሪፖርት ክትትል', 'Safety education': 'የደህንነት ትምህርት', 'Support directory': 'የድጋፍ ዝርዝር',
  }
  return <nav className="workspace-tabs" aria-label={`${id} workspace sections`}>{items.map(([key, label]) => <Link key={key} className={view === key ? 'active' : ''} to={`/module/${id}/${key}`}>{language === 'am' ? (amLabels[label] || label) : label}</Link>)}</nav>
}

function SectionHeader({ eyebrow, title, description, action }) {
  return <header className="workspace-section-heading"><div><span className="section-kicker">{eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>{action}</header>
}

function SearchBox({ value, onChange, placeholder = 'Search this workspace' }) {
  return <label className="workspace-search"><Search size={18}/><input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder}/></label>
}

function EmptyState({ title, text }) {
  return <div className="workspace-empty"><Search size={22}/><strong>{title}</strong><p>{text}</p></div>
}

function ActionButton({ children, ...props }) {
  return <button className="button button-solid" {...props}>{children}</button>
}

function LearningWorkspace({ view, itemId }) {
  const [university, setUniversity] = useState('All universities')
  const [department, setDepartment] = useState('All departments')
  const [query, setQuery] = useState('')
  const [requests, setRequests] = useStoredState('safeher-tutor-requests', [])
  const [groups, setGroups] = useStoredState('safeher-study-groups', studyGroups)
  const [progress, setProgress] = useStoredState('safeher-course-progress', Object.fromEntries(courses.map((course) => [course.id, course.progress])))
  const [groupForm, setGroupForm] = useState(false)
  const [message, setMessage] = useState('')
  const selectedCourse = courses.find((course) => course.id === itemId)
  const filteredCourses = courses.filter((course) => (university === 'All universities' || course.university === university) && (department === 'All departments' || course.department === department) && `${course.title} ${course.department}`.toLowerCase().includes(query.toLowerCase()))
  const completedLessons = Object.values(progress).reduce((sum, value) => sum + Math.round(value / 10), 0)

  if (view === 'course' && selectedCourse) return <><WorkspaceTabs id="learning" view="courses"/><CourseDetail course={selectedCourse} progress={progress[selectedCourse.id] ?? selectedCourse.progress} onComplete={() => setProgress({ ...progress, [selectedCourse.id]: Math.min(100, (progress[selectedCourse.id] ?? selectedCourse.progress) + 10) })}/></>

  return <>
    <WorkspaceTabs id="learning" view={view}/>
    {view === 'overview' && <><SectionHeader eyebrow="ACADEMIC EXCELLENCE" title="Your learning, connected" description="Explore courses, study resources, peer tutoring, and exam preparation in one campus-friendly space."/><div className="workspace-metric-grid"><MetricCard icon={BookOpen} label="Courses in the library" value={courses.length}/><MetricCard icon={CheckCircle2} label="Lessons completed" value={completedLessons}/><MetricCard icon={UsersRound} label="Peer tutors" value={tutors.length}/><MetricCard icon={GraduationCap} label="Study circles" value={groups.length}/></div><div className="workspace-columns"><FeaturePanel title="Continue learning" text="Pick up a course or browse by university and department." action={<Link className="text-link" to="/module/learning/courses">Browse courses <ArrowRight size={15}/></Link>}><div className="compact-course-list">{courses.slice(0, 3).map((course) => <CourseRow key={course.id} course={course} progress={progress[course.id] ?? course.progress}/>)}</div></FeaturePanel><FeaturePanel title="Top peer tutors" text="Student-to-student academic support, built around campus schedules."><TutorList tutors={tutors.slice(0, 2)} onRequest={(name) => { setRequests([...requests, { tutor: name, date: new Date().toISOString() }]); setMessage(`Tutoring request for ${name} saved in this demo.`) }}/></FeaturePanel></div><Notice>{message}</Notice></>}
    {view === 'courses' && <><SectionHeader eyebrow="COURSE DIRECTORY" title="Browse campus courses" description="Filter sample courses by university and department. Course content is demonstration material."/><div className="workspace-filter-row"><select value={university} onChange={(event) => setUniversity(event.target.value)}><option>All universities</option>{universities.map((name) => <option key={name}>{name}</option>)}</select><select value={department} onChange={(event) => setDepartment(event.target.value)}><option>All departments</option>{departments.map((name) => <option key={name}>{name}</option>)}</select><SearchBox value={query} onChange={setQuery} placeholder="Search courses"/></div><div className="workspace-card-grid">{filteredCourses.map((course) => <CourseCard key={course.id} course={course} progress={progress[course.id] ?? course.progress}/>)}</div>{filteredCourses.length === 0 && <EmptyState title="No matching courses" text="Try a different university, department, or search term."/>}</>}
    {view === 'materials' && <MaterialsWorkspace/>}
    {view === 'tutors' && <><SectionHeader eyebrow="PEER TUTORING" title="Find a student tutor" description="Browse sample tutor profiles and request a study session. Requests stay in your browser."/><TutorList tutors={tutors} onRequest={(name) => { setRequests([...requests, { tutor: name, date: new Date().toISOString() }]); setMessage(`Request sent locally to ${name}.`); }}/><div className="workspace-note"><CheckCircle2 size={18}/><p>You have made <strong>{requests.length}</strong> demo tutoring requests from this browser.</p></div><Notice>{message}</Notice></>}
    {view === 'groups' && <><SectionHeader eyebrow="STUDY TOGETHER" title="Academic study groups" description="Join a revision circle or create a new group for your course." action={<ActionButton onClick={() => setGroupForm(!groupForm)}><Plus size={16}/> Create a study group</ActionButton>}/>{groupForm && <GroupCreator onCreate={(group) => { setGroups([...groups, { ...group, members: 1, meeting: 'Schedule to be agreed' }]); setGroupForm(false); setMessage('Your study group was created locally.') }}/>}<div className="workspace-card-grid">{groups.map((group) => <article className="workspace-card" key={group.name}><span className="card-icon"><UsersRound size={20}/></span><h3>{group.name}</h3><p>{group.subject} · {group.campus}</p><div className="card-meta"><span>{group.members} members</span><span>{group.meeting}</span></div><button className="button button-soft" onClick={() => setMessage(`You joined ${group.name} in this demo.`)}>Join study group <ArrowRight size={15}/></button></article>)}</div><Notice>{message}</Notice></>}
    {view === 'progress' && <><SectionHeader eyebrow="YOUR ACADEMIC JOURNEY" title="Learning progress" description="Progress is saved locally in this browser and is only demonstration data."/><div className="workspace-card-grid">{courses.map((course) => <CourseRow key={course.id} course={course} progress={progress[course.id] ?? course.progress}/>)}</div><div className="workspace-note"><Award size={20}/><p><strong>Peer recognition</strong><br/>Top sample learners this term: Liya G. · 94%, Mimi T. · 91%, Sara A. · 89%.</p></div></>}
  </>
}

function CourseCard({ course, progress }) {
  return <article className="workspace-card course-card"><div className="card-topline"><span className="card-icon"><BookOpen size={20}/></span><span className="sample-tag">DEMO COURSE</span></div><h3>{course.title}</h3><p>{course.department} · {course.university}</p><div className="card-meta"><span>{course.level}</span><span>{course.lessons} lessons</span></div><ProgressBar value={progress}/><Link className="button button-soft" to={`/module/learning/course/${course.id}`}>Open course <ArrowRight size={15}/></Link></article>
}

function CourseRow({ course, progress, moduleId = 'learning' }) {
  return <Link className="course-row" to={`/module/${moduleId}/course/${course.id}`}><span className="card-icon"><BookOpen size={18}/></span><span className="course-row-copy"><strong>{course.title}</strong><small>{course.department} · {course.lessons} lessons</small><ProgressBar value={progress}/></span><ChevronRight size={18}/></Link>
}

function CourseDetail({ course, progress, onComplete }) {
  const [playing, setPlaying] = useState(false)
  return <section className="course-detail-workspace"><SectionHeader eyebrow={`${course.university} · ${course.department}`} title={course.title} description={`A ${course.level.toLowerCase()} sample course with ${course.lessons} lessons, study notes, and peer support.`}/><div className="course-detail-grid"><article className="lesson-stage"><div className="lesson-video"><button aria-label={playing ? 'Pause lesson demo' : 'Play lesson demo'} onClick={() => setPlaying(!playing)}>{playing ? <span className="pause-mark">Ⅱ</span> : <Play size={26} fill="currentColor"/>}</button><span>{playing ? 'Playing lesson preview · 00:28 / 04:10' : 'Recorded lesson demonstration'}</span><div className={`lesson-progress ${playing ? 'playing' : ''}`}/></div><h3>Lesson 1: Core concepts</h3><p>This interactive preview represents a recorded lesson. Video playback is simulated; use the guided notes and mark the lesson complete to update progress.</p><div className="lesson-actions"><button className="button button-soft" onClick={() => window.print()}><Printer size={15}/> Print lesson notes</button><button className="button button-solid" onClick={onComplete}><CheckCircle2 size={16}/> Mark lesson complete</button></div></article><aside className="course-outline"><span className="section-kicker">COURSE OUTLINE</span>{Array.from({ length: Math.min(course.lessons, 6) }, (_, index) => <div className="outline-row" key={index}><span className={index < Math.round(progress / 20) ? 'outline-done' : ''}>{index < Math.round(progress / 20) ? <CheckCircle2 size={16}/> : `${index + 1}`}</span><div><strong>{index === 0 ? 'Core concepts' : `Practice module ${index + 1}`}</strong><small>Reading · 12 min</small></div></div>)}<ProgressBar value={progress}/><small>{progress}% course progress</small></aside></div></section>
}

function MaterialsWorkspace() {
  const [active, setActive] = useState(null)
  return <><SectionHeader eyebrow="STUDY LIBRARY" title="Materials for focused study" description="Sample notes, revision sheets, and printable resources. Open a preview or print it to PDF."/><div className="workspace-card-grid">{materials.map((material) => <article className="workspace-card" key={material.title}><span className="card-icon"><FileText size={20}/></span><span className="sample-tag">{material.type}</span><h3>{material.title}</h3><p>{material.course}</p><p>{material.detail}</p><div className="card-meta"><span>{material.pages} pages</span><span>Sample resource</span></div><button className="button button-soft" onClick={() => setActive(material)}>Open study resource <ArrowRight size={15}/></button></article>)}</div>{active && <Modal title={active.title} onClose={() => setActive(null)}><p className="modal-kicker">{active.course} · {active.pages} pages</p><p>{active.detail}</p><div className="resource-preview"><h3>Study prompts</h3><ol><li>Write down the three ideas that feel clearest.</li><li>Explain one idea in your own words, without looking at the notes.</li><li>List a question to bring to your next study group.</li></ol><p>These are sample study notes for SafeHer frontend demonstration use.</p></div><button className="button button-solid" onClick={() => window.print()}><Printer size={16}/> Print or save as PDF</button></Modal>}</>
}

function TutorList({ tutors: tutorItems, onRequest }) {
  return <div className="workspace-card-grid">{tutorItems.map((tutor) => <article className="workspace-card tutor-card" key={tutor.name}><span className="profile-initials">{tutor.name.split(' ').map((part) => part[0]).join('')}</span><span className="sample-tag">STUDENT TUTOR</span><h3>{tutor.name}</h3><p>{tutor.field} · {tutor.university}</p><div className="card-meta"><span>★ {tutor.rating} · {tutor.sessions} sessions</span><span>{tutor.availability}</span></div><button className="button button-soft" onClick={() => onRequest(tutor.name)}>Request peer tutoring <ArrowRight size={15}/></button></article>)}</div>
}

function GroupCreator({ onCreate }) {
  const [name, setName] = useState('')
  const [subject, setSubject] = useState('')
  return <form className="workspace-form inline-form" onSubmit={(event) => { event.preventDefault(); onCreate({ name, subject, campus: 'My university' }) }}><label>Group name<input required minLength="4" value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Year 2 exam study circle"/></label><label>Course or subject<input required value={subject} onChange={(event) => setSubject(event.target.value)} placeholder="e.g. Biology"/></label><button className="button button-solid" type="submit"><Plus size={16}/> Create group</button></form>
}

function CommunityWorkspace({ view, itemId }) {
  const [posts, setPosts] = useStoredState('safeher-community-posts', seedPosts)
  const [groups, setGroups] = useStoredState('safeher-community-groups', researchGroups)
  const [conversations, setConversations] = useStoredState('safeher-conversations', {
    'Hana Mekonnen': [{ id: 1, sender: 'Hana Mekonnen', text: 'Hi! Your study plan was helpful.', time: 'Yesterday, 18:20', received: true }],
    'Mimi Tadesse': [{ id: 2, sender: 'You', text: 'Let us review the project together.', time: 'Today, 09:10', received: false }],
  })
  const [selectedStudent, setSelectedStudent] = useState(students[0]?.name || '')
  const [messageDraft, setMessageDraft] = useState('')
  const [blockedUsers, setBlockedUsers] = useStoredState('safeher-blocked-users', [])
  const [reportLog, setReportLog] = useStoredState('safeher-community-reports', [])
  const [joinedDepartments, setJoinedDepartments] = useStoredState('safeher-department-memberships', [])
  const [joinedRooms, setJoinedRooms] = useStoredState('safeher-joined-rooms', [])
  const [roomMessages, setRoomMessages] = useStoredState('safeher-room-messages', {})
  const [roomDraft, setRoomDraft] = useState('')
  const [selectedRoom, setSelectedRoom] = useState('')
  const [mentorChat, setMentorChat] = useStoredState('safeher-mentor-chat', {})
  const [selectedMentor, setSelectedMentor] = useState(tutors[0]?.name || '')
  const [mentorDraft, setMentorDraft] = useState('')
  const [chatLoading, setChatLoading] = useState(false)
  const [draft, setDraft] = useState('')
  const [groupName, setGroupName] = useState('')
  const [commentDraft, setCommentDraft] = useState({})
  const [message, setMessage] = useState('')
  const profile = students.find((student) => student.name.toLowerCase().startsWith((itemId || '').toLowerCase()))
  function sendDirectMessage(event) {
    event.preventDefault()
    const text = messageDraft.trim()
    if (!text) { setMessage('Enter a message before sending.'); return }
    if (blockedUsers.includes(selectedStudent)) { setMessage('You have blocked this account. Unblock it before sending a message.'); return }
    setChatLoading(true)
    setConversations((current) => ({ ...current, [selectedStudent]: [...(current[selectedStudent] || []), { id: Date.now(), sender: 'You', text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), received: false }] }))
    setMessageDraft('')
    setMessage(`Message sent locally to ${selectedStudent}.`)
    window.setTimeout(() => {
      setConversations((current) => ({ ...current, [selectedStudent]: [...(current[selectedStudent] || []), { id: Date.now() + 1, sender: selectedStudent, text: 'Thanks for your message. This is a simulated received response.', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), received: true }] }))
      setChatLoading(false)
    }, 650)
  }
  function toggleBlock(name) {
    if (!window.confirm(blockedUsers.includes(name) ? `Unblock ${name}?` : `Block ${name}? They will no longer appear as available for direct messaging.`)) return
    setBlockedUsers(blockedUsers.includes(name) ? blockedUsers.filter((item) => item !== name) : [...blockedUsers, name])
    setMessage(blockedUsers.includes(name) ? `${name} was unblocked.` : `${name} was blocked locally.`)
  }
  function reportAccount(name) {
    if (!window.confirm(`Report ${name} for inappropriate conduct?`)) return
    const reason = window.prompt('Add a short reason (optional):', '') || 'No reason provided'
    setReportLog([{ id: Date.now(), account: name, reason, created: new Date().toLocaleString() }, ...reportLog])
    setMessage(`Report for ${name} was recorded locally. No report was sent to a service.`)
  }
  function sendRoomMessage(event) {
    event.preventDefault()
    const text = roomDraft.trim()
    if (!selectedRoom) { setMessage('Select a room before sending a message.'); return }
    if (!text) { setMessage('Enter a discussion message.'); return }
    setRoomMessages({ ...roomMessages, [selectedRoom]: [...(roomMessages[selectedRoom] || []), { id: Date.now(), sender: 'You', text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }] })
    setRoomDraft('')
  }
  function sendMentorMessage(event) {
    event.preventDefault()
    const text = mentorDraft.trim()
    if (!text) { setMessage('Enter a mentor message.'); return }
    setMentorChat({ ...mentorChat, [selectedMentor]: [...(mentorChat[selectedMentor] || []), { id: Date.now(), sender: 'You', text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }] })
    setMentorDraft('')
  }
  function submitPost(event) { event.preventDefault(); setPosts([{ id: `post-${Date.now()}`, author: 'You', university: 'Your university', time: 'Just now', text: draft, likes: 0, liked: false, comments: [] }, ...posts]); setDraft(''); setMessage('Your post was saved in this browser.') }
  function toggleLike(id) { setPosts(posts.map((post) => post.id === id ? { ...post, liked: !post.liked, likes: post.likes + (post.liked ? -1 : 1) } : post)) }
  function addComment(post) { const text = commentDraft[post.id]?.trim(); if (!text) return; setPosts(posts.map((item) => item.id === post.id ? { ...item, comments: [...item.comments, text] } : item)); setCommentDraft({ ...commentDraft, [post.id]: '' }) }
  return <><WorkspaceTabs id="community" view={view}/>
    {view === 'profile' && profile && <><SectionHeader eyebrow="STUDENT PROFILE · SAMPLE" title={profile.name} description={`${profile.field} · ${profile.campus}`}/><div className="profile-detail-card"><span className="profile-initials large-initials">{profile.name.split(' ').map((part) => part[0]).join('')}</span><div><span className="sample-tag">STUDENT ACHIEVEMENT</span><h3>{profile.achievement}</h3><p>Connect through shared academic interests and campus communities.</p><button className="button button-soft" onClick={() => setMessage(`Connection request for ${profile.name} saved locally.`)}><Send size={15}/> Connect in demo</button></div></div><Notice>{message}</Notice></>}
    {view === 'messages' && <><SectionHeader eyebrow="PRIVATE DEMO MESSAGES" title="Student conversations" description="Messages are browser-local demonstrations. No private message is sent to another person."/><div className="message-layout"><aside className="conversation-list"><strong>Conversations</strong>{students.map((student) => <button key={student.name} className={selectedStudent === student.name ? 'active' : ''} onClick={() => { setSelectedStudent(student.name); setMessage('') }}><span className="profile-initials small-initials">{student.name.split(' ').map((part) => part[0]).join('')}</span><span><b>{student.name}</b><small>{(conversations[student.name] || []).at(-1)?.text || 'Start a conversation'}</small></span></button>)}</aside><section className="conversation-panel"><header><div><strong>{selectedStudent}</strong><small>{blockedUsers.includes(selectedStudent) ? 'Blocked locally' : 'Direct message demo'}</small></div><div className="conversation-actions"><button className="icon-btn" title="Report account" onClick={() => reportAccount(selectedStudent)}><ShieldAlert size={17}/></button><button className="icon-btn" title={blockedUsers.includes(selectedStudent) ? 'Unblock account' : 'Block account'} onClick={() => toggleBlock(selectedStudent)}><Ban size={17}/></button></div></header><div className="message-thread" aria-live="polite">{(conversations[selectedStudent] || []).length ? (conversations[selectedStudent] || []).map((chat) => <article className={chat.received ? 'message received' : 'message sent'} key={chat.id}><p>{chat.text}</p><time>{chat.sender} · {chat.time}</time></article>) : <div className="workspace-empty"><MessageCircle size={22}/><strong>No messages yet</strong><p>Send the first browser-local message.</p></div>}{chatLoading && <p className="workspace-inline-notice">Simulating a received response…</p>}</div><form className="conversation-compose" onSubmit={sendDirectMessage}><input aria-label="Message" value={messageDraft} onChange={(event) => setMessageDraft(event.target.value)} maxLength="500" placeholder={blockedUsers.includes(selectedStudent) ? 'Unblock this account to send messages' : 'Write a message…'} disabled={blockedUsers.includes(selectedStudent) || chatLoading}/><button className="comment-send" disabled={blockedUsers.includes(selectedStudent) || chatLoading} aria-label="Send message"><Send size={16}/></button></form></section></div><Notice>{message}</Notice></>}
    {view === 'departments' && <><SectionHeader eyebrow="DEPARTMENT COMMUNITIES" title="Find your department community" description="Join a campus community based on your field of study. Membership is stored locally."/><div className="workspace-card-grid">{departments.map((department) => <article className="workspace-card" key={department}><span className="card-icon"><UsersRound size={20}/></span><span className="sample-tag">COMMUNITY</span><h3>{department}</h3><p>Department students, study questions, and campus discussions.</p><div className="card-meta"><span>{joinedDepartments.includes(department) ? 'Member' : 'Not joined'}</span><span>Local community</span></div><button className="button button-soft" onClick={() => { setJoinedDepartments(joinedDepartments.includes(department) ? joinedDepartments.filter((item) => item !== department) : [...joinedDepartments, department]); setMessage(joinedDepartments.includes(department) ? `Left ${department}.` : `Joined ${department} locally.`) }}>{joinedDepartments.includes(department) ? 'Leave community' : 'Join community'} <ArrowRight size={15}/></button></article>)}</div><Notice>{message}</Notice></>}
    {view === 'feed' && <><SectionHeader eyebrow="STUDENT COMMUNITY" title="A campus community that moves with you" description="Share a learning win, find collaborators, and connect across Ethiopian university communities."/><form className="post-composer" onSubmit={submitPost}><label htmlFor="community-post">Start a thoughtful conversation</label><textarea id="community-post" required minLength="8" maxLength="500" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Share a study tip, a question, or a collaboration idea…"/><div><small>{draft.length}/500 · Posts are stored in this browser.</small><button className="button button-solid" type="submit"><Send size={15}/> Publish post</button></div></form><Notice>{message}</Notice><div className="community-feed">{posts.map((post) => <article className="feed-post" key={post.id}><div className="feed-author"><span className="profile-initials">{post.author.split(' ').map((part) => part[0]).join('')}</span><div><strong>{post.author}</strong><small>{post.university} · {post.time}</small></div></div><p>{post.text}</p><div className="feed-actions"><button className={post.liked ? 'liked' : ''} onClick={() => toggleLike(post.id)}><Heart size={16} fill={post.liked ? 'currentColor' : 'none'}/> {post.likes} likes</button><span><MessageCircle size={16}/> {post.comments.length} comments</span></div><div className="comment-list">{post.comments.map((comment, index) => <p key={`${post.id}-${index}`}><strong>Community member</strong> {comment}</p>)}</div><form className="comment-form" onSubmit={(event) => { event.preventDefault(); addComment(post) }}><input aria-label="Write a comment" value={commentDraft[post.id] || ''} onChange={(event) => setCommentDraft({ ...commentDraft, [post.id]: event.target.value })} placeholder="Add a useful comment…"/><button aria-label="Post comment"><Send size={15}/></button></form></article>)}</div></>}
    {view === 'students' && <><SectionHeader eyebrow="STUDENT DIRECTORY" title="Meet your campus peers" description="Discover women students, their interests, and achievements across sample university communities."/><div className="workspace-card-grid">{students.map((student) => <article className="workspace-card student-card" key={student.name}><span className="profile-initials">{student.name.split(' ').map((part) => part[0]).join('')}</span><h3>{student.name}</h3><p>{student.field} · {student.campus}</p><span className="achievement-chip"><Award size={14}/>{student.achievement}</span><Link className="button button-soft" to={`/module/community/profile/${encodeURIComponent(student.name.split(' ')[0])}`}>View student profile <ArrowRight size={15}/></Link></article>)}</div></>}
    {view === 'research' && <><SectionHeader eyebrow="RESEARCH NETWORK" title="Find a research group" description="Join a sample working group to explore shared questions and plan a collaboration."/><div className="workspace-card-grid">{groups.map((group) => <article className="workspace-card" key={group.name}><span className="card-icon"><Lightbulb size={20}/></span><span className="sample-tag">{group.field}</span><h3>{group.name}</h3><p>{group.campus}</p><div className="card-meta"><span>{group.members} student researchers</span><span>Open to collaborators</span></div><button className="button button-soft" onClick={() => setMessage(`Interest in ${group.name} saved locally.`)}>Request to join <ArrowRight size={15}/></button></article>)}</div><Notice>{message}</Notice></>}
    {view === 'rooms' && <><SectionHeader eyebrow="COLLABORATION ROOMS" title="Create and join discussion groups" description="Create a working room, join a group, and leave browser-local discussion messages."/><form className="workspace-form inline-form" onSubmit={(event) => { event.preventDefault(); const name = groupName.trim(); if (name.length < 4) { setMessage('Enter a room name with at least 4 characters.'); return }; setGroups([...groups, { name, field: 'Student-led project', members: 1, campus: 'Cross-campus' }]); setGroupName(''); setMessage('Discussion room created in this browser.') }}><label>Room name<input required minLength="4" value={groupName} onChange={(event) => setGroupName(event.target.value)} placeholder="e.g. Accessible campus maps"/></label><button className="button button-solid" type="submit"><Plus size={16}/> Create discussion room</button></form><div className="workspace-card-grid">{groups.map((group) => <article className="workspace-card" key={group.name}><span className="card-icon"><UsersRound size={20}/></span><h3>{group.name}</h3><p>{group.field} · {group.campus}</p><div className="card-meta"><span>{group.members} member(s)</span><span>{joinedRooms.includes(group.name) ? 'Joined' : 'Available'}</span></div><div className="card-actions"><button className="button button-soft" onClick={() => { setJoinedRooms(joinedRooms.includes(group.name) ? joinedRooms.filter((item) => item !== group.name) : [...joinedRooms, group.name]); setMessage(joinedRooms.includes(group.name) ? `Left ${group.name}.` : `Joined ${group.name} locally.`) }}>{joinedRooms.includes(group.name) ? 'Leave' : 'Join room'}</button>{joinedRooms.includes(group.name) && <button className="button button-soft" onClick={() => setSelectedRoom(group.name)}>Open discussion</button>}</div></article>)}</div>{selectedRoom && <section className="group-discussion"><header><div><span className="section-kicker">GROUP DISCUSSION</span><h3>{selectedRoom}</h3></div><button className="icon-btn" onClick={() => setSelectedRoom('')} aria-label="Close discussion"><X size={17}/></button></header><div className="message-thread group-thread">{(roomMessages[selectedRoom] || []).length ? (roomMessages[selectedRoom] || []).map((chat) => <article className="message sent" key={chat.id}><p>{chat.text}</p><time>{chat.sender} · {chat.time}</time></article>) : <p className="workspace-note-text">No recent messages. Start the discussion.</p>}</div><form className="conversation-compose" onSubmit={sendRoomMessage}><input value={roomDraft} onChange={(event) => setRoomDraft(event.target.value)} maxLength="500" placeholder="Write to the group…"/><button className="comment-send" aria-label="Send group message"><Send size={16}/></button></form></section>}<Notice>{message}</Notice></>}
    {view === 'mentors' && <><SectionHeader eyebrow="MENTOR NETWORK" title="Communicate with a mentor" description="Choose an availability-supported mentor and use the browser-local message interface."/><div className="mentor-chat-layout"><div className="workspace-card-grid">{tutors.map((tutor) => <article className={`workspace-card tutor-card ${selectedMentor === tutor.name ? 'selected-card' : ''}`} key={tutor.name}><span className="profile-initials">{tutor.name.split(' ').map((part) => part[0]).join('')}</span><h3>{tutor.name}</h3><p>{tutor.field} · {tutor.university}</p><div className="card-meta"><span>Available {tutor.availability}</span><span>★ {tutor.rating}</span></div><button className="button button-soft" onClick={() => setSelectedMentor(tutor.name)}>Open communication <MessageCircle size={15}/></button></article>)}</div><section className="conversation-panel mentor-panel"><header><div><strong>{selectedMentor}</strong><small>Mentor availability: {tutors.find((item) => item.name === selectedMentor)?.availability || 'Not listed'}</small></div></header><div className="message-thread">{(mentorChat[selectedMentor] || []).map((chat) => <article className="message sent" key={chat.id}><p>{chat.text}</p><time>{chat.time}</time></article>)}</div>{(mentorChat[selectedMentor] || []).length === 0 && <div className="workspace-empty"><MessageCircle size={22}/><strong>No mentor messages yet</strong><p>This is a local demonstration and is not sent to a mentor.</p></div>}<form className="conversation-compose" onSubmit={sendMentorMessage}><input value={mentorDraft} onChange={(event) => setMentorDraft(event.target.value)} maxLength="500" placeholder="Write a mentor message…"/><button className="comment-send" aria-label="Send mentor message"><Send size={16}/></button></form></section></div><Notice>{message}</Notice></>}
  </>
}

function OpportunityWorkspace({ view, itemId }) {
  const { savedItems, toggleSavedItem } = useApp()
  const [query, setQuery] = useState('')
  const [type, setType] = useState('All types')
  const [country, setCountry] = useState('All countries')
  const [reminders, setReminders] = useStoredState('safeher-deadline-reminders', [])
  const [selected, setSelected] = useState(scholarships.find((item) => item.id === itemId) || null)
  const filtered = scholarships.filter((item) => (view !== 'saved' || savedItems.includes(item.id)) && (type === 'All types' || item.type === type) && (country === 'All countries' || item.country === country) && `${item.title} ${item.provider} ${item.description}`.toLowerCase().includes(query.toLowerCase()))
  return <><WorkspaceTabs id="opportunities" view={view}/>
    {view === 'preparation' ? <ApplicationPrep/> : <><SectionHeader eyebrow="SAMPLE LISTINGS · NOT VERIFIED" title={view === 'saved' ? 'Your saved opportunities' : 'Scholarships and opportunities'} description="Every opportunity below is sample demonstration content. Verify eligibility and provider details independently; applications are not submitted here."/><div className="workspace-filter-row"><SearchBox value={query} onChange={setQuery} placeholder="Search by title, provider, or subject"/><select value={type} onChange={(event) => setType(event.target.value)}><option>All types</option>{[...new Set(scholarships.map((item) => item.type))].map((item) => <option key={item}>{item}</option>)}</select><select value={country} onChange={(event) => setCountry(event.target.value)}><option>All countries</option><option>Ethiopia</option><option>Regional</option><option>International</option></select></div><div className="workspace-card-grid">{filtered.map((item) => <article className="workspace-card opportunity-card" key={item.id}><div className="card-topline"><span className="card-icon"><GraduationCap size={20}/></span><span className="sample-tag">SAMPLE · NOT VERIFIED</span></div><span className="opportunity-type">{item.category} · {item.type}</span><h3>{item.title}</h3><p>{item.provider} · {item.country}</p><div className="card-meta"><span>{item.funding}</span><span><CalendarDays size={14}/> {item.deadline}</span></div><p className="eligibility-copy"><strong>Eligibility:</strong> {item.eligibility}</p><div className="card-actions"><button className="button button-soft" onClick={() => setSelected(item)}>View details</button><button className={`icon-btn save-toggle ${savedItems.includes(item.id) ? 'active' : ''}`} onClick={() => toggleSavedItem(item.id)} aria-label={savedItems.includes(item.id) ? 'Unsave opportunity' : 'Save opportunity'}><Bookmark size={18} fill={savedItems.includes(item.id) ? 'currentColor' : 'none'}/></button><button className={`icon-btn save-toggle ${reminders.includes(item.id) ? 'active' : ''}`} onClick={() => setReminders(reminders.includes(item.id) ? reminders.filter((id) => id !== item.id) : [...reminders, item.id])} aria-label="Toggle deadline reminder"><CalendarDays size={18}/></button></div></article>)}</div>{filtered.length === 0 && <EmptyState title={view === 'saved' ? 'No saved opportunities yet' : 'No opportunities match'} text="Adjust your filters or save an opportunity to see it here."/>}</>}
    {selected && <Modal title={selected.title} onClose={() => setSelected(null)}><span className="sample-tag">SAMPLE LISTING · NOT VERIFIED</span><p className="modal-kicker">{selected.provider} · {selected.country} · {selected.type}</p><p>{selected.description}</p><div className="detail-grid"><span><b>Funding</b>{selected.funding}</span><span><b>Deadline</b>{selected.deadline}</span><span><b>Eligibility</b>{selected.eligibility}</span></div><p className="workspace-note-text">This fictional listing is for interface demonstration only. No application is submitted to a provider.</p><button className="button button-soft" onClick={() => { toggleSavedItem(selected.id); setSelected(null) }}><Bookmark size={15}/> Save opportunity</button></Modal>}
  </>
}

function ApplicationPrep() {
  return <><SectionHeader eyebrow="APPLICATION PREPARATION" title="Prepare a thoughtful application" description="Practical checklists for planning, writing, and reviewing an opportunity application."/><div className="workspace-card-grid">{[['Read the eligibility closely', 'Compare your current study level, programme, citizenship, and required documents with the listing.'], ['Build a document folder', 'Keep an updated CV, transcript, references, and a short statement draft ready to review.'], ['Plan backward from the deadline', 'Set personal milestones for references, drafts, proofreading, and submission.']].map(([title, text], index) => <article className="workspace-card" key={title}><span className="step-number">0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="workspace-note"><ShieldCheck size={18}/><p>SafeHer does not verify sample opportunities or submit forms to scholarship providers.</p></div></>
}

function InnovationWorkspace({ view }) {
  const [ideas, setIdeas] = useStoredState('safeher-startup-ideas', [])
  const [profiles, setProfiles] = useStoredState('safeher-business-profiles', [])
  const [formMessage, setFormMessage] = useState('')
  return <><WorkspaceTabs id="innovation" view={view}/>
    {view === 'overview' && <><SectionHeader eyebrow="WOMEN INNOVATORS HUB" title="Turn a campus idea into a first step" description="Test a concept, find a collaborator, and explore entrepreneurship resources using local sample data."/><div className="workspace-metric-grid"><MetricCard icon={Lightbulb} label="Ideas saved here" value={ideas.length}/><MetricCard icon={UsersRound} label="Business profiles" value={profiles.length}/><MetricCard icon={Award} label="Open sample challenges" value={competitions.length}/></div><div className="workspace-card-grid">{competitions.map((item) => <article className="workspace-card" key={item.title}><span className="card-icon"><Award size={20}/></span><span className="sample-tag">SAMPLE COMPETITION</span><h3>{item.title}</h3><p>{item.focus}</p><div className="card-meta"><span>{item.stage}</span><span>Closes {item.closes}</span></div><Link className="button button-soft" to="/module/innovation/competitions">Explore challenge <ArrowRight size={15}/></Link></article>)}</div></>}
    {view === 'ideas' && <><SectionHeader eyebrow="IDEA STUDIO" title="Register a business idea" description="This form stores your draft on this device only. It does not register a legal business or share your idea."/><IdeaForm onSubmit={(idea) => { setIdeas([{ ...idea, id: Date.now(), created: new Date().toLocaleDateString() }, ...ideas]); setFormMessage('Idea saved on this device.') }}/><Notice>{formMessage}</Notice>{ideas.length > 0 && <div className="workspace-card-grid">{ideas.map((idea) => <article className="workspace-card" key={idea.id}><span className="sample-tag">YOUR LOCAL DEMO DRAFT</span><h3>{idea.name}</h3><p>{idea.summary}</p><div className="card-meta"><span>{idea.sector}</span><span>{idea.created}</span></div></article>)}</div>}</>}
    {view === 'competitions' && <><SectionHeader eyebrow="INNOVATION CHALLENGES" title="Explore sample competitions" description="Fictional practice listings. Dates and eligibility are not verified; no entry is sent to an organizer."/><div className="workspace-card-grid">{competitions.map((item) => <article className="workspace-card" key={item.title}><span className="card-icon"><Award size={20}/></span><span className="sample-tag">DEMONSTRATION</span><h3>{item.title}</h3><p>{item.focus}</p><div className="card-meta"><span>{item.stage}</span><span>Close date {item.closes}</span></div><button className="button button-soft" onClick={() => setFormMessage(`Saved interest in ${item.title}.`)}>Save my interest <ArrowRight size={15}/></button></article>)}</div><Notice>{formMessage}</Notice></>}
    {view === 'tutorials' && <><SectionHeader eyebrow="STARTUP RESOURCES" title="A practical first toolkit" description="Short guides to help you shape, test, and explain an early-stage idea."/><div className="workspace-card-grid">{['Business model canvas', 'Talk to your first users', 'Simple cash-flow planning', 'Pitching a campus idea'].map((title, index) => <article className="workspace-card" key={title}><span className="card-icon"><FileText size={20}/></span><span className="sample-tag">GUIDE 0{index + 1}</span><h3>{title}</h3><p>Practical prompts, small exercises, and a checklist to work through with a mentor.</p><button className="button button-soft" onClick={() => window.print()}><Printer size={15}/> Open printable guide</button></article>)}</div></>}
    {view === 'funding' && <><SectionHeader eyebrow="MENTORS & FUNDING" title="Find guidance for your next step" description="These are sample pathways, not verified funding offers. Create a business profile to organise your interests."/><form className="workspace-form inline-form" onSubmit={(event) => { event.preventDefault(); const data = new FormData(event.currentTarget); setProfiles([...profiles, { name: data.get('business'), sector: data.get('sector') }]); event.currentTarget.reset(); setFormMessage('Business profile saved locally.') }}><label>Project or business name<input name="business" required minLength="3" placeholder="Name your project"/></label><label>Sector<select name="sector"><option>Technology</option><option>Food & agriculture</option><option>Education</option><option>Creative enterprise</option><option>Health</option></select></label><button className="button button-solid"><Plus size={16}/> Create business profile</button></form><div className="workspace-card-grid">{profiles.map((profile, index) => <article className="workspace-card" key={`${profile.name}-${index}`}><span className="sample-tag">LOCAL PROFILE</span><h3>{profile.name}</h3><p>{profile.sector}</p></article>)}{['Startup mentoring circle', 'Sample campus innovation grant', 'Women founders peer group'].map((item) => <article className="workspace-card" key={item}><span className="card-icon"><UsersRound size={20}/></span><span className="sample-tag">SAMPLE RESOURCE</span><h3>{item}</h3><p>Demonstration directory entry. No provider or funding is verified.</p></article>)}</div><Notice>{formMessage}</Notice></>}
  </>
}

function IdeaForm({ onSubmit }) {
  const [name, setName] = useState('')
  const [sector, setSector] = useState('Education')
  const [summary, setSummary] = useState('')
  return <form className="workspace-form" onSubmit={(event) => { event.preventDefault(); onSubmit({ name, sector, summary }); setName(''); setSummary('') }}><label>Idea name<input value={name} onChange={(event) => setName(event.target.value)} minLength="3" maxLength="70" required placeholder="A clear working title"/></label><label>Sector<select value={sector} onChange={(event) => setSector(event.target.value)}><option>Education</option><option>Technology</option><option>Agriculture</option><option>Health</option><option>Creative enterprise</option></select></label><label>What problem are you exploring?<textarea value={summary} onChange={(event) => setSummary(event.target.value)} minLength="20" maxLength="500" required placeholder="Describe the need and who it affects."/></label><button type="submit" className="button button-solid"><Plus size={16}/> Save idea draft</button></form>
}

function SafetyWorkspace({ view }) {
  const [reports, setReports] = useStoredState('safeher-incident-reports', [])
  const [trackingRef, setTrackingRef] = useState('')
  const [tracked, setTracked] = useState(null)
  const [selectedReport, setSelectedReport] = useState(null)
  const [notice, setNotice] = useState('')
  const [anonymous, setAnonymous] = useState(true)
  const [sosConfirm, setSosConfirm] = useState(false)
  const [sosStatus, setSosStatus] = useState('')
  const [contacts, setContacts] = useStoredState('safeher-trusted-contacts', [])
  const [contactDraft, setContactDraft] = useState({ name: '', phone: '', relationship: '' })
  const [editingContact, setEditingContact] = useState(null)
  const [locationStatus, setLocationStatus] = useState('Location sharing is off.')
  const [locationData, setLocationData] = useState(null)
  const [watchingLocation, setWatchingLocation] = useState(false)
  const locationWatchRef = useRef(null)
  const [checkIn, setCheckIn] = useStoredState('safeher-safety-checkin', null)
  const [checkInDuration, setCheckInDuration] = useState('30')
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    if (!checkIn) return undefined
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [checkIn])
  useEffect(() => () => {
    if (locationWatchRef.current !== null && navigator.geolocation) navigator.geolocation.clearWatch(locationWatchRef.current)
  }, [])
  function submitReport(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const title = String(data.get('title') || '').trim()
    const category = data.get('category')
    const description = String(data.get('description') || '').trim()
    const date = data.get('date')
    const location = String(data.get('location') || '').trim()
    if (title.length < 4) { setNotice('Enter a report title with at least 4 characters.'); return }
    if (!category) { setNotice('Choose an incident category.'); return }
    if (description.length < 10) { setNotice('Describe the incident with at least 10 characters.'); return }
    if (!date) { setNotice('Choose the incident date.'); return }
    const reference = `SH-DEMO-${Date.now().toString(36).toUpperCase()}`
    const report = { reference, title, category, description, date, location, anonymous, status: 'Saved locally — no report was transmitted', created: new Date().toLocaleString() }
    setReports((current) => [report, ...current])
    setTracked(report)
    setTrackingRef(reference)
    setNotice(`Private demo report saved for this session: ${reference}`)
    form.reset()
    setAnonymous(true)
  }
  function findReport(event) { event.preventDefault(); setTracked(reports.find((report) => report.reference === trackingRef.trim().toUpperCase()) || null) }
  function sendEmergencyAlert() {
    setSosConfirm(false)
    setSosStatus('SOS confirmed locally. No emergency alert was sent because no delivery service is connected.')
  }
  function saveContact(event) {
    event.preventDefault()
    const name = contactDraft.name.trim()
    const phone = contactDraft.phone.trim()
    const digits = phone.replace(/\D/g, '')
    if (name.length < 2) { setNotice('Enter the trusted contact name.'); return }
    if (digits.length < 7) { setNotice('Enter a valid phone number containing at least 7 digits.'); return }
    if (!phone.match(/^[0-9+\s().-]+$/)) { setNotice('Phone number contains unsupported characters.'); return }
    if (editingContact !== null) {
      setContacts(contacts.map((contact, index) => index === editingContact ? { name, phone, relationship: contactDraft.relationship.trim() || 'Trusted contact' } : contact))
      setNotice('Trusted contact updated locally.')
    } else {
      setContacts([...contacts, { name, phone, relationship: contactDraft.relationship.trim() || 'Trusted contact' }])
      setNotice('Trusted contact added locally.')
    }
    setContactDraft({ name: '', phone: '', relationship: '' })
    setEditingContact(null)
  }
  function removeContact(index) {
    if (!window.confirm(`Remove ${contacts[index].name} from trusted contacts?`)) return
    setContacts(contacts.filter((_, contactIndex) => contactIndex !== index))
    setNotice('Trusted contact removed locally.')
  }
  function startLocationSharing() {
    if (!navigator.geolocation) { setLocationStatus('Location services are unavailable in this browser.'); return }
    setLocationStatus('Waiting for your location permission…')
    locationWatchRef.current = navigator.geolocation.watchPosition(
      (position) => { setLocationData({ latitude: position.coords.latitude, longitude: position.coords.longitude, accuracy: Math.round(position.coords.accuracy) }); setWatchingLocation(true); setLocationStatus('Location sharing is on. Coordinates are shown only on this device.') },
      (error) => { setWatchingLocation(false); setLocationStatus(error.code === error.PERMISSION_DENIED ? 'Location permission was denied. Location sharing remains off.' : 'Location could not be obtained. Location sharing remains off.') },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 30000 }
    )
  }
  function stopLocationSharing() {
    if (locationWatchRef.current !== null) navigator.geolocation.clearWatch(locationWatchRef.current)
    locationWatchRef.current = null
    setWatchingLocation(false)
    setLocationData(null)
    setLocationStatus('Location sharing is off.')
  }
  function startCheckIn(event) {
    event.preventDefault()
    const minutes = Number(checkInDuration)
    if (!Number.isInteger(minutes) || minutes < 5 || minutes > 240) { setNotice('Choose a check-in duration between 5 and 240 minutes.'); return }
    const endTime = Date.now() + minutes * 60000
    setCheckIn({ status: 'Active', startedAt: new Date().toISOString(), endTime, duration: minutes })
    setNow(Date.now())
    setNotice(`Safety check-in started for ${minutes} minutes. No alert is sent by this demo.`)
  }
  const checkInOverdue = checkIn && checkIn.status === 'Active' && now >= checkIn.endTime
  return <><WorkspaceTabs id="safety" view={view}/>
    <div className="safety-demo-warning"><ShieldAlert size={20}/><div><strong>Frontend safety demo · no emergency delivery service is connected</strong><p>Nothing is transmitted to police, universities, counsellors, or emergency services. Location and incident details remain under the browser controls described below.</p></div></div>
    {view === 'report' && <><SectionHeader eyebrow="PRIVATE INCIDENT REPORTING" title="Record an incident privately" description="This form demonstrates a report flow. It does not send data anywhere and stores demo reports only in this browser."/><form className="workspace-form safety-form" onSubmit={submitReport} autoComplete="off"><label>Report title<input name="title" required minLength="4" maxLength="100" placeholder="Short, non-identifying report title"/></label><label>Incident category<select name="category" required><option value="">Choose a category</option>{['Sexual harassment', 'Gender-based violence', 'Discrimination', 'Bullying', 'Cyberbullying', 'Academic exploitation', 'Threat or intimidation', 'Other student welfare concern'].map((category) => <option key={category}>{category}</option>)}</select></label><label>What happened?<textarea name="description" required minLength="10" maxLength="1000" placeholder="Describe what happened without adding information you do not want to keep on this device."/></label><div className="safety-form-grid"><label>Incident date<input name="date" type="date" required max={new Date().toISOString().slice(0, 10)}/></label><label>Optional location<input name="location" maxLength="120" placeholder="General area only, if safe"/></label></div><label className="checkbox-row"><input type="checkbox" checked={anonymous} onChange={(event) => setAnonymous(event.target.checked)}/> Mark this demo report as anonymous</label><p className="privacy-callout">Demo report details are stored locally in this browser. They are never transmitted to an authority or external service.</p><button className="button button-solid" type="submit"><ShieldCheck size={16}/> Save private demo report</button></form>{notice && <div className="workspace-note"><CheckCircle2 size={18}/><p>{notice}</p></div>}<SectionHeader eyebrow="YOUR LOCAL REPORTS" title="Submitted reports" description="View demo reports stored on this device."/><div className="workspace-card-grid">{reports.length ? reports.map((report) => <article className="workspace-card" key={report.reference}><span className="sample-tag">LOCAL DEMO</span><h3>{report.title}</h3><p>{report.category}</p><div className="card-meta"><span>{report.date}</span><span>{report.reference}</span></div><button className="button button-soft" onClick={() => setSelectedReport(report)}>View details <ArrowRight size={15}/></button></article>) : <EmptyState title="No reports yet" text="Submit a demo report to see it here."/>}</div>{selectedReport && <Modal title={selectedReport.title} onClose={() => setSelectedReport(null)}><span className="sample-tag">LOCAL DEMO · NOT TRANSMITTED</span><div className="detail-grid"><span><b>Reference</b>{selectedReport.reference}</span><span><b>Category</b>{selectedReport.category}</span><span><b>Incident date</b>{selectedReport.date}</span><span><b>Optional location</b>{selectedReport.location || 'Not provided'}</span></div><p>{selectedReport.description}</p><p className="workspace-note-text">Created {selectedReport.created}. This report is demonstration data only.</p></Modal>}</>}
    {view === 'sos' && <><SectionHeader eyebrow="EMERGENCY SOS" title="Prepare an emergency action" description="Confirmation is required. This frontend has no connection to emergency services or trusted contacts."/><article className="sos-panel"><Siren size={38}/><h3>Emergency SOS</h3><p>Use a real emergency service directly if you are in immediate danger. This button does not place a call or send an alert.</p>{contacts.length > 0 && <div className="sos-contact-list"><strong>Saved trusted contacts</strong>{contacts.map((contact, index) => <span key={`${contact.name}-${index}`}><b>{contact.name}</b> · {contact.phone}</span>)}</div>}{sosConfirm ? <div className="sos-confirmation" role="alertdialog" aria-modal="true"><strong>Confirm local SOS action?</strong><p>No alert or message will be delivered.</p><div className="card-actions"><button className="button button-solid" onClick={sendEmergencyAlert}>Confirm SOS</button><button className="button button-soft" onClick={() => { setSosConfirm(false); setSosStatus('SOS action cancelled. No alert was sent.') }}>Cancel</button></div></div> : <button className="sos-button" onClick={() => { setSosStatus(''); setSosConfirm(true) }}>Hold space: Activate SOS</button>}{sosStatus && <p className="sos-status" role="status">{sosStatus}</p>}{sosStatus && <button className="button button-soft" onClick={() => setSosStatus('')}>Reset SOS status</button>}</article></>}
    {view === 'contacts' && <><SectionHeader eyebrow="TRUSTED EMERGENCY CONTACTS" title="Manage trusted contacts" description="Contact details are stored locally in this browser. They are not contacted automatically."/><form className="workspace-form" onSubmit={saveContact}><div className="safety-form-grid"><label>Full name<input value={contactDraft.name} onChange={(event) => setContactDraft({ ...contactDraft, name: event.target.value })} required maxLength="80" placeholder="Trusted person"/></label><label>Phone number<input value={contactDraft.phone} onChange={(event) => setContactDraft({ ...contactDraft, phone: event.target.value })} required placeholder="+251..."/></label></div><label>Relationship<select value={contactDraft.relationship} onChange={(event) => setContactDraft({ ...contactDraft, relationship: event.target.value })}><option value="">Choose a relationship</option><option>Family member</option><option>Friend</option><option>Mentor</option><option>University support</option><option>Other trusted person</option></select></label><button className="button button-solid" type="submit">{editingContact !== null ? 'Update contact' : 'Add trusted contact'} <Plus size={15}/></button></form>{contacts.length ? <div className="workspace-card-grid">{contacts.map((contact, index) => <article className="workspace-card" key={`${contact.name}-${index}`}><span className="card-icon"><Phone size={20}/></span><h3>{contact.name}</h3><p>{contact.relationship}</p><div className="card-meta"><span>{contact.phone}</span></div><div className="card-actions"><button className="button button-soft" onClick={() => { setEditingContact(index); setContactDraft(contact) }}>Edit</button><button className="icon-btn" onClick={() => removeContact(index)} aria-label={`Remove ${contact.name}`}><Trash2 size={17}/></button></div></article>)}</div> : <div className="workspace-empty"><Phone size={22}/><strong>No trusted contacts yet</strong><p>Add a person you would contact directly in an emergency.</p></div>}<Notice>{notice}</Notice></>}
    {view === 'location' && <><SectionHeader eyebrow="OPTIONAL LOCATION SHARING" title="Choose whether to share location" description="Permission is requested only after you choose to share. Coordinates are not transmitted or saved."/><article className="location-panel"><MapPin size={28}/><h3>{locationStatus}</h3><p>SafeHer may only request your browser's location for this interface when you press “Share location.” You can stop sharing at any time. Browser permission can also be changed in browser settings.</p>{locationData && <div className="location-details"><strong>Approximate coordinates</strong><span>Latitude: {locationData.latitude.toFixed(5)}</span><span>Longitude: {locationData.longitude.toFixed(5)}</span><span>Accuracy: about {locationData.accuracy} metres</span></div>}<div className="card-actions">{!watchingLocation ? <button className="button button-solid" onClick={startLocationSharing}><Navigation size={15}/> Share location</button> : <button className="button button-soft" onClick={stopLocationSharing}>Stop location sharing</button>}</div></article></>}
    {view === 'checkin' && <><SectionHeader eyebrow="SAFETY CHECK-IN" title="Set a personal check-in" description="The timer stays in this browser. No person is alerted and no message is sent when it becomes overdue."/><div className="checkin-grid"><form className="workspace-form" onSubmit={startCheckIn}><label>Check-in duration<select value={checkInDuration} onChange={(event) => setCheckInDuration(event.target.value)}><option value="5">5 minutes</option><option value="15">15 minutes</option><option value="30">30 minutes</option><option value="60">1 hour</option><option value="120">2 hours</option><option value="240">4 hours</option></select></label><button className="button button-solid" type="submit"><Clock3 size={16}/> Start safety check-in</button></form>{checkIn ? <article className={`checkin-status ${checkInOverdue ? 'overdue' : ''}`}><span className="section-kicker">{checkInOverdue ? 'OVERDUE' : 'ACTIVE CHECK-IN'}</span><h3>{checkInOverdue ? 'Check-in is overdue' : 'Waiting for completion'}</h3><p>Started {new Date(checkIn.startedAt).toLocaleString()} · Duration {checkIn.duration} minutes</p>{checkInOverdue ? <p>Nothing was sent automatically. Complete the check-in when safe.</p> : <p>Complete this check-in before the timer ends.</p>}<button className="button button-soft" onClick={() => { setCheckIn({ ...checkIn, status: 'Completed', completedAt: new Date().toISOString() }); setNotice('Safety check-in marked complete locally.') }}>{checkIn.status === 'Completed' ? 'Check-in completed' : 'Mark check-in complete'} <CheckCircle2 size={16}/></button></article> : <article className="checkin-status"><span className="section-kicker">NO ACTIVE CHECK-IN</span><h3>Start a timer when useful</h3><p>Choose a duration and complete the check-in manually.</p></article>}</div><Notice>{notice}</Notice></>}
    {view === 'track' && <><SectionHeader eyebrow="LOCAL REPORT TRACKING" title="Track a saved demo report" description="References are looked up from demo reports stored in this browser."/><form className="workspace-form inline-form" onSubmit={findReport}><label>Demo reference<input value={trackingRef} onChange={(event) => setTrackingRef(event.target.value)} placeholder="SH-DEMO-…" required/></label><button className="button button-solid" type="submit"><Search size={16}/> Find demo status</button></form>{tracked ? <article className="workspace-card tracking-result"><span className="sample-tag">NOT TRANSMITTED</span><h3>{tracked.title}</h3><p>{tracked.status}</p><div className="card-meta"><span>{tracked.category}</span><span>{tracked.reference}</span><span>{tracked.created}</span></div>{tracked.location && <p>General location: {tracked.location}</p>}</article> : trackingRef && <p className="workspace-note-text">No matching demo report in this browser.</p>}</>}
    {view === 'education' && <><SectionHeader eyebrow="SAFETY EDUCATION" title="Know your options" description="General educational information only. For immediate danger, use a trusted local emergency service directly."/><div className="workspace-card-grid">{[['Digital boundaries', 'Review privacy settings, block unwanted contact, save evidence only if safe, and use trusted devices.'], ['Academic boundaries', 'Keep written records of academic decisions and seek a trusted student support contact when appropriate.'], ['Support planning', 'Consider who you trust, what feels safe to share, and what practical support you need next.']].map(([title, text]) => <article className="workspace-card" key={title}><span className="card-icon"><ShieldCheck size={20}/></span><h3>{title}</h3><p>{text}</p></article>)}</div></>}
    {view === 'referrals' && <><SectionHeader eyebrow="SUPPORT DIRECTORY" title="Support categories to verify locally" description="No contact number or organization is verified or connected here. Confirm official details directly with the provider."/><div className="workspace-card-grid">{[['University student support', 'A university student affairs, counselling, gender, or safeguarding office may help with campus procedures.'], ['Local counselling', 'A locally operating licensed or accredited counselling provider may offer confidential support.'], ['Legal information', 'A locally qualified legal aid provider can explain rights and procedures.'], ['Trusted support person', 'A trusted friend, family member, faculty adviser, or mentor may help with practical next steps.']].map(([title, text]) => <article className="workspace-card" key={title}><span className="card-icon"><UsersRound size={20}/></span><span className="sample-tag">VERIFY OFFICIALLY</span><h3>{title}</h3><p>{text}</p></article>)}</div><p className="workspace-note-text">This directory intentionally does not claim verification or invent emergency numbers. Contact details must be checked using the organization's official published channels.</p></>}
  </>
}

function AcademyWorkspace({ view, itemId }) {
  const [progress, setProgress] = useStoredState('safeher-academy-progress', {})
  const course = academyCourses.find((item) => item.id === itemId)
  if (view === 'course' && course) return <><WorkspaceTabs id="academy" view="catalog"/><CourseDetail course={{ ...course, university: 'SafeHer Academy', department: course.category, level: 'Open access' }} progress={progress[course.id] || course.progress * 10} onComplete={() => setProgress({ ...progress, [course.id]: Math.min(100, (progress[course.id] || course.progress * 10) + 20) })}/></>
  const completedCount = Object.values(progress).filter((value) => value >= 100).length
  return <><WorkspaceTabs id="academy" view={view}/>
    {view === 'catalog' && <><SectionHeader eyebrow="WOMEN EMPOWERMENT ACADEMY" title="Skills for the future you choose" description="Short learning pathways across leadership, technology, finance, communication, and career development."/><div className="workspace-card-grid">{academyCourses.map((item) => <article className="workspace-card" key={item.id}><span className="card-icon"><BookOpen size={20}/></span><span className="sample-tag">{item.category}</span><h3>{item.title}</h3><p>{item.description}</p><div className="card-meta"><span>{item.lessons} lessons</span><span>{item.duration}</span></div><ProgressBar value={progress[item.id] ?? item.progress * 10}/><Link className="button button-soft" to={`/module/academy/course/${item.id}`}>Open learning path <ArrowRight size={15}/></Link></article>)}</div></>}
    {view === 'progress' && <><SectionHeader eyebrow="MY LEARNING" title="Your academy progress" description="Learning progress is saved locally in this browser."/><div className="workspace-card-grid">{academyCourses.map((item) => <CourseRow key={item.id} moduleId="academy" course={{ ...item, department: item.category, lessons: item.lessons }} progress={progress[item.id] ?? item.progress * 10}/>)}</div></>}
    {view === 'certificates' && <><SectionHeader eyebrow="ACHIEVEMENTS" title="Certificates demonstration" description="Finish a sample course to unlock a locally generated certificate preview."/>{completedCount ? academyCourses.filter((item) => progress[item.id] >= 100).map((item) => <article className="certificate-preview" key={item.id}><Award size={32}/><span className="section-kicker">SAFEHER LEARNING DEMONSTRATION</span><h3>Certificate of Completion</h3><p>{item.title}</p><button className="button button-soft" onClick={() => window.print()}><Printer size={15}/> Print certificate</button></article>) : <EmptyState title="No certificates yet" text="Complete every lesson in a demo course to preview a certificate."/>}</>}
  </>
}

function CareerWorkspace({ view }) {
  const { savedItems, toggleSavedItem } = useApp()
  const [query, setQuery] = useState('')
  const [field, setField] = useState('All fields')
  const [cv, setCv] = useStoredState('safeher-cv-draft', { name: '', email: '', university: '', department: '', summary: '', experience: '' })
  const [portfolio, setPortfolio] = useStoredState('safeher-portfolio-draft', [])
  const [message, setMessage] = useState('')
  const filteredJobs = jobs.filter((job) => (view !== 'saved' || savedItems.includes(job.id)) && (field === 'All fields' || job.field === field) && `${job.title} ${job.organization} ${job.location} ${job.field}`.toLowerCase().includes(query.toLowerCase()))
  return <><WorkspaceTabs id="careers" view={view}/>
    {(view === 'jobs' || view === 'saved') && <><SectionHeader eyebrow="SAMPLE VACANCIES · NOT VERIFIED" title={view === 'saved' ? 'Saved jobs' : 'Find an opportunity to grow'} description="All positions shown are fictional sample listings, not verified vacancies. No job applications are submitted through this demo."/><div className="workspace-filter-row"><SearchBox value={query} onChange={setQuery} placeholder="Search title, location, or skill"/><select value={field} onChange={(event) => setField(event.target.value)}><option>All fields</option>{[...new Set(jobs.map((job) => job.field))].map((item) => <option key={item}>{item}</option>)}</select></div><div className="workspace-card-grid">{filteredJobs.map((job) => <article className="workspace-card" key={job.id}><div className="card-topline"><span className="card-icon"><BriefcaseBusiness size={20}/></span><span className="sample-tag">SAMPLE · NOT VERIFIED</span></div><h3>{job.title}</h3><p>{job.organization} · {job.location}</p><div className="card-meta"><span>{job.type} · {job.field}</span><span>Closes {job.deadline}</span></div><p>{job.description}</p><div className="card-actions"><button className="button button-soft" onClick={() => setMessage(`${job.title} is a sample listing. It is not a verified vacancy.`)}>View details</button><button className={`icon-btn save-toggle ${savedItems.includes(job.id) ? 'active' : ''}`} onClick={() => toggleSavedItem(job.id)} aria-label="Save sample job"><Bookmark size={18} fill={savedItems.includes(job.id) ? 'currentColor' : 'none'}/></button></div></article>)}</div>{filteredJobs.length === 0 && <EmptyState title="No saved jobs yet" text="Save a sample listing to keep it here."/>}<Notice>{message}</Notice></>}
    {view === 'cv' && <><SectionHeader eyebrow="CAREER TOOLKIT" title="Build a clear, confident CV" description="Your editable draft stays in this browser. Use Print or Save as PDF to create a copy."/><div className="cv-builder-grid"><form className="workspace-form" onSubmit={(event) => { event.preventDefault(); setMessage('CV draft saved locally.') }}>{[['name', 'Full name'], ['email', 'Email'], ['university', 'University'], ['department', 'Field of study']].map(([key, label]) => <label key={key}>{label}<input type={key === 'email' ? 'email' : 'text'} value={cv[key]} onChange={(event) => setCv({ ...cv, [key]: event.target.value })} placeholder={label} required={key === 'name'}/></label>)}<label>Profile summary<textarea value={cv.summary} onChange={(event) => setCv({ ...cv, summary: event.target.value })} maxLength="400" placeholder="A short, specific introduction."/></label><label>Experience and achievements<textarea value={cv.experience} onChange={(event) => setCv({ ...cv, experience: event.target.value })} placeholder="Projects, volunteering, awards, and responsibilities."/></label><div className="card-actions"><button className="button button-solid">Save CV draft</button><button type="button" className="button button-soft" onClick={() => window.print()}><Printer size={15}/> Print CV</button></div><Notice>{message}</Notice></form><CVPreview cv={cv}/></div></>}
    {view === 'portfolio' && <><SectionHeader eyebrow="PORTFOLIO BUILDER" title="Show your work and what you learned" description="Add sample projects to a local portfolio preview."/><form className="workspace-form inline-form" onSubmit={(event) => { event.preventDefault(); const data = new FormData(event.currentTarget); setPortfolio([...portfolio, { title: data.get('title'), description: data.get('description') }]); event.currentTarget.reset(); setMessage('Project added to your local portfolio.') }}><label>Project title<input name="title" required placeholder="Project or research title"/></label><label>Short description<input name="description" required placeholder="What did you contribute?"/></label><button className="button button-solid"><Plus size={16}/> Add project</button></form><div className="workspace-card-grid">{portfolio.map((item, index) => <article className="workspace-card" key={`${item.title}-${index}`}><span className="sample-tag">PORTFOLIO PROJECT</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div><Notice>{message}</Notice></>}
    {view === 'guidance' && <><SectionHeader eyebrow="CAREER GUIDANCE" title="Prepare for your next opportunity" description="Practical tools for career exploration, interviews, and professional networking."/><div className="workspace-card-grid">{[['Interview practice', 'Use the STAR structure: situation, task, action, result. Practise aloud with a peer and refine one example at a time.'], ['Professional introduction', 'Draft a 30-second introduction: what you study, what you are learning, and what kind of work interests you.'], ['Networking with care', 'Ask a specific question, share your context, and follow up with a short thank-you after a helpful conversation.']].map(([title, text]) => <article className="workspace-card" key={title}><span className="card-icon"><MessageCircle size={20}/></span><h3>{title}</h3><p>{text}</p></article>)}</div></>}
  </>
}

function CVPreview({ cv }) {
  return <article className="cv-preview"><span className="section-kicker">PRINT PREVIEW</span><h2>{cv.name || 'Your name'}</h2><p>{cv.email || 'email@example.com'} · {cv.university || 'University'} · {cv.department || 'Field of study'}</p><h3>Profile</h3><p>{cv.summary || 'Add a brief profile summary to introduce your strengths and interests.'}</p><h3>Experience & achievements</h3><p>{cv.experience || 'Add projects, volunteering, awards, or experience.'}</p></article>
}

function InstitutionWorkspace({ view }) {
  const [comparison, setComparison] = useState(['Addis Ababa University', 'Hawassa University'])
  const [notice, setNotice] = useState('')
  const chartColors = ['#D99A24', '#80602B', '#B8B2A9', '#191714']
  function exportRows() {
    const rows = [['Month', 'Female learners', 'Scholarships', 'Mentors', 'Employment pathways'], ...institutionData.map((item) => [item.month, item.learners, item.scholarships, item.mentors, item.employment])]
    const csv = rows.map((row) => row.map((field) => `"${String(field).replaceAll('"', '""')}"`).join(',')).join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'safeher-sample-institution-report.csv'; anchor.click(); URL.revokeObjectURL(url)
    setNotice('Sample CSV exported to your device.')
  }
  const participation = view === 'compare' ? universityCompareData.filter((row) => comparison.some((name) => row.region === name)) : regionalData
  return <><WorkspaceTabs id="institutions" view={view}/><SectionHeader eyebrow="INSTITUTIONAL ANALYTICS · SAMPLE DATA" title="Use insight to guide support" description="All figures are mock aggregate data for interface demonstration. No personal case data is included." action={<span className="sample-tag">ANONYMIZED SAMPLE</span>}/>
    {view === 'overview' && <><div className="workspace-metric-grid"><MetricCard icon={UsersRound} label="Female student participation" value="8,420" detail="sample learners this year"/><MetricCard icon={GraduationCap} label="Academic progress" value="76%" detail="sample course completion"/><MetricCard icon={Award} label="Scholarship matches" value="311" detail="sample referrals"/><MetricCard icon={BriefcaseBusiness} label="Career pathways" value="184" detail="sample listings"/></div><div className="institution-chart-grid"><ChartPanel title="Participation and pathways"><ResponsiveContainer width="100%" height={290}><AreaChart data={institutionData}><CartesianGrid strokeDasharray="3 5" vertical={false}/><XAxis dataKey="month"/><YAxis/><Tooltip/><Legend/><Area type="monotone" dataKey="learners" name="Learners" stroke="#D99A24" fill="#F5EBDD"/><Area type="monotone" dataKey="mentors" name="Mentor matches" stroke="#80602B" fill="#F5EBDD"/></AreaChart></ResponsiveContainer></ChartPanel><ChartPanel title="Sample service distribution"><ResponsiveContainer width="100%" height={290}><PieChart><Pie data={[{ name: 'Academic', value: 42 }, { name: 'Scholarships', value: 25 }, { name: 'Career', value: 20 }, { name: 'Enterprise', value: 13 }]} dataKey="value" nameKey="name" outerRadius={90} label>{chartColors.map((color,index)=><Cell key={index} fill={color}/>)}</Pie><Tooltip/><Legend/></PieChart></ResponsiveContainer></ChartPanel></div></>}
    {view === 'compare' && <><div className="workspace-filter-row">{universities.slice(0, 5).map((name) => <label className="checkbox-row comparison-option" key={name}><input type="checkbox" checked={comparison.includes(name)} onChange={() => setComparison(comparison.includes(name) ? comparison.filter((item) => item !== name) : [...comparison, name])}/>{name}</label>)}</div><ChartPanel title="University comparison · sample participation">{participation.length ? <ResponsiveContainer width="100%" height={370}><BarChart data={participation}><CartesianGrid strokeDasharray="3 5" vertical={false}/><XAxis dataKey="region"/><YAxis/><Tooltip/><Legend/><Bar dataKey="participation" name="Participation index" fill="#D99A24" radius={[6, 6, 0, 0]}/><Bar dataKey="support" name="Support access index" fill="#80602B" radius={[6, 6, 0, 0]}/></BarChart></ResponsiveContainer> : <EmptyState title="Choose a university" text="Select one or more sample universities to compare."/>}</ChartPanel></>}
    {view === 'regional' && <><ChartPanel title="Regional participation · sample index"><ResponsiveContainer width="100%" height={360}><BarChart data={regionalData} layout="vertical" margin={{ left: 20 }}><CartesianGrid strokeDasharray="3 5" horizontal={false}/><XAxis type="number"/><YAxis dataKey="region" type="category" width={105}/><Tooltip/><Legend/><Bar dataKey="participation" name="Participation" fill="#D99A24" radius={[0, 6, 6, 0]}/><Bar dataKey="support" name="Support access" fill="#80602B" radius={[0, 6, 6, 0]}/></BarChart></ResponsiveContainer></ChartPanel><p className="workspace-note-text">Regions and index values are fictional sample data for layout testing, not official statistics.</p></>}
    {view === 'export' && <><div className="workspace-card export-card"><span className="card-icon"><Download size={20}/></span><h3>Download sample institutional report</h3><p>Export aggregate monthly mock values as a CSV file. No individual student or case records are included.</p><button className="button button-solid" onClick={exportRows}><ArrowDownToLine size={16}/> Export sample CSV</button><Notice>{notice}</Notice></div><ChartPanel title="Preview of exported fields"><div className="table-scroll"><table className="sample-table"><thead><tr><th>Month</th><th>Learners</th><th>Scholarships</th><th>Mentors</th><th>Career pathways</th></tr></thead><tbody>{institutionData.map((item) => <tr key={item.month}><td>{item.month}</td><td>{item.learners}</td><td>{item.scholarships}</td><td>{item.mentors}</td><td>{item.employment}</td></tr>)}</tbody></table></div></ChartPanel></>}
  </>
}

function MetricCard({ icon: Icon, label, value, detail }) {
  return <article className="workspace-metric"><span className="metric-icon"><Icon size={20}/></span><div><small>{label}</small><strong>{value}</strong>{detail && <span>{detail}</span>}</div></article>
}

function ProgressBar({ value }) {
  return <div className="workspace-progress" role="progressbar" aria-valuenow={value} aria-valuemin="0" aria-valuemax="100"><span style={{ width: `${value}%` }}/><small>{value}%</small></div>
}

function FeaturePanel({ title, text, action, children }) {
  return <section className="feature-panel"><header><div><h3>{title}</h3><p>{text}</p></div>{action}</header>{children}</section>
}

function ChartPanel({ title, children }) {
  return <section className="chart-panel"><h3>{title}</h3>{children}</section>
}

function Modal({ title, onClose, children }) {
  return <div className="workspace-modal" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}><section role="dialog" aria-modal="true" aria-label={title}><button className="icon-btn modal-x" onClick={onClose} aria-label="Close dialog"><X size={19}/></button><span className="section-kicker">SAFEHER DEMONSTRATION</span><h2>{title}</h2>{children}</section></div>
}

function Notice({ children }) {
  return children ? <p className="workspace-inline-notice" role="status">{children}</p> : null
}
