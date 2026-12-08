import { BookOpen, BriefcaseBusiness, GraduationCap, HeartHandshake, Lightbulb, ShieldCheck, Sparkles, UsersRound } from 'lucide-react'

export const modules = [
  { id: 'learning', letter: '01', title: 'Academic excellence', short: 'Learn together, go further.', description: 'Live and recorded lessons, study resources, peer tutoring, and mentorship built around your department and goals.', icon: BookOpen, tint: 'cream', image: 'https://images.pexels.com/photos/32773025/pexels-photo-32773025.jpeg?auto=compress&cs=tinysrgb&w=900', imageAlt: 'Women students attending a university lecture', items: ['Live & recorded lessons', 'PDF learning library', 'Peer tutoring circles', 'Academic progress tracker'] },
  { id: 'community', letter: '02', title: 'Talented students', short: 'Find your people.', description: 'Meet ambitious students, share research, build together, and grow your leadership network across Ethiopia.', icon: UsersRound, tint: 'white', image: 'https://images.pexels.com/photos/25856925/pexels-photo-25856925.jpeg?auto=compress&cs=tinysrgb&w=900', imageAlt: 'Ethiopian women and community members gathered together', items: ['Student networking', 'Research groups', 'Collaboration rooms', 'Leadership mentors'] },
  { id: 'opportunities', letter: '03', title: 'Scholarships & opportunities', short: 'Make your next move.', description: 'Explore curated scholarships, fellowships, internships, and practical application guidance.', icon: GraduationCap, tint: 'amber', image: 'https://images.pexels.com/photos/14594674/pexels-photo-14594674.jpeg?auto=compress&cs=tinysrgb&w=900', imageAlt: 'Women graduates celebrating an academic milestone', items: ['Opportunity search', 'Deadline reminders', 'Application tutorials', 'Local & global listings'] },
  { id: 'innovation', letter: '04', title: 'Women innovators', short: 'Turn ideas into impact.', description: 'A practical home for women-led ideas: mentorship, startup resources, competitions, and funding discovery.', icon: Lightbulb, tint: 'gray', image: 'https://images.pexels.com/photos/40769842/pexels-photo-40769842.jpeg?auto=compress&cs=tinysrgb&w=900', imageAlt: 'Ethiopian woman working at a local market stall', items: ['Startup idea studio', 'Innovation challenges', 'Business mentorship', 'Grant & investor directory'] },
  { id: 'safety', letter: '05', title: 'Protection & support', short: 'Support starts by listening.', description: 'Find safety information, learn about support options, and explore a private, simulated case-reporting flow.', icon: ShieldCheck, tint: 'white', image: 'https://images.pexels.com/photos/17698838/pexels-photo-17698838.jpeg?auto=compress&cs=tinysrgb&w=900', imageAlt: 'Ethiopian woman wearing a white headscarf', items: ['Confidentiality guidance', 'Support information', 'Referral directory', 'Demo case tracking'] },
  { id: 'academy', letter: '06', title: 'Empowerment academy', short: 'Build skills for what is next.', description: 'Short, practical learning pathways for leadership, financial confidence, digital fluency, and career growth.', icon: Sparkles, tint: 'cream', image: 'https://images.pexels.com/photos/32668041/pexels-photo-32668041.jpeg?auto=compress&cs=tinysrgb&w=900', imageAlt: 'Women students participating in a classroom session', items: ['Leadership & speaking', 'Financial literacy', 'Digital & AI skills', 'Career development'] },
  { id: 'careers', letter: '07', title: 'Career gateway', short: 'Your talent deserves a stage.', description: 'Discover early-career opportunities and shape a confident CV, portfolio, and professional profile.', icon: BriefcaseBusiness, tint: 'gray', image: 'https://images.pexels.com/photos/19113133/pexels-photo-19113133.jpeg?auto=compress&cs=tinysrgb&w=900', imageAlt: 'Ethiopian woman graduate in academic dress', items: ['Jobs & internships', 'CV builder', 'Portfolio workspace', 'Career guidance'] },
  { id: 'institutions', letter: '08', title: 'Institutional insights', short: 'Turn insight into action.', description: 'A role-based view of anonymized platform activity, participation, and opportunity access.', icon: HeartHandshake, tint: 'amber', image: 'https://images.pexels.com/photos/17272179/pexels-photo-17272179.jpeg?auto=compress&cs=tinysrgb&w=900', imageAlt: 'Ethiopian woman speaking at a community gathering', items: ['Institution snapshots', 'Participation trends', 'Opportunity statistics', 'Anonymized insights'] },
]

export const roles = [
  { id: 'student', label: 'Student', icon: GraduationCap },
  { id: 'tutor', label: 'Senior student tutor', icon: BookOpen },
  { id: 'mentor', label: 'Academic mentor', icon: UsersRound },
  { id: 'innovator', label: 'Innovator', icon: Lightbulb },
  { id: 'gender-officer', label: 'Gender officer', icon: ShieldCheck },
  { id: 'counsellor', label: 'Counsellor', icon: HeartHandshake },
  { id: 'administrator', label: 'University administrator', icon: BriefcaseBusiness },
  { id: 'government', label: 'Government monitor', icon: Sparkles },
]

export const opportunities = [
  { title: 'Women in STEM Fellowship', type: 'Fellowship', place: 'Addis Ababa · Hybrid', deadline: 'Mar 28, 2026', tag: 'Fully funded' },
  { title: 'African Leadership Initiative', type: 'Leadership', place: 'Regional · Remote', deadline: 'Apr 12, 2026', tag: 'Applications open' },
  { title: 'Digital Futures Internship', type: 'Internship', place: 'Hawassa · On-site', deadline: 'Apr 20, 2026', tag: 'Technology' },
]

export const impactData = [
  { month: 'Jan', learners: 220 }, { month: 'Feb', learners: 295 }, { month: 'Mar', learners: 360 },
  { month: 'Apr', learners: 410 }, { month: 'May', learners: 485 }, { month: 'Jun', learners: 560 },
]