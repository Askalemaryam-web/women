export const universities = ['Addis Ababa University', 'Hawassa University', 'Bahir Dar University', 'Jimma University', 'Mekelle University', 'University of Gondar']

export const departments = ['Computer Science', 'Information Technology', 'Engineering', 'Medicine', 'Economics', 'Agriculture']

export const courses = [
  { id: 'cs101', title: 'Foundations of Programming', department: 'Computer Science', university: 'Addis Ababa University', level: 'Year 1', lessons: 12, progress: 75, tutor: 'Liya T.' },
  { id: 'it204', title: 'Networks & Digital Systems', department: 'Information Technology', university: 'Hawassa University', level: 'Year 2', lessons: 9, progress: 42, tutor: 'Marta K.' },
  { id: 'eng220', title: 'Design Thinking for Engineers', department: 'Engineering', university: 'Bahir Dar University', level: 'Year 2', lessons: 8, progress: 20, tutor: 'Saba M.' },
  { id: 'eco110', title: 'Economics for Everyday Life', department: 'Economics', university: 'Jimma University', level: 'Year 1', lessons: 10, progress: 100, tutor: 'Hana D.' },
]

export const materials = [
  { title: 'Programming fundamentals: revision notes', course: 'Foundations of Programming', type: 'Study guide', pages: 18, detail: 'Variables, control flow, functions, and worked practice questions.' },
  { title: 'Computer networks: quick reference', course: 'Networks & Digital Systems', type: 'PDF notes', pages: 12, detail: 'A concise guide to protocols, network layers, and troubleshooting.' },
  { title: 'Engineering design workbook', course: 'Design Thinking for Engineers', type: 'Workbook', pages: 24, detail: 'A structured worksheet for defining and testing a design challenge.' },
  { title: 'Exam preparation planner', course: 'All departments', type: 'Planner', pages: 6, detail: 'A printable two-week revision plan with active-recall prompts.' },
]

export const tutors = [
  { name: 'Liya Tadesse', field: 'Computer Science', university: 'Addis Ababa University', rating: '4.9', sessions: 38, availability: 'Tue · Thu' },
  { name: 'Marta Kebede', field: 'Information Technology', university: 'Hawassa University', rating: '4.8', sessions: 26, availability: 'Mon · Wed' },
  { name: 'Saba Mekonnen', field: 'Engineering', university: 'Bahir Dar University', rating: '5.0', sessions: 19, availability: 'Fri · Sat' },
]

export const studyGroups = [
  { name: 'CS exam preparation circle', subject: 'Computer Science', campus: 'Addis Ababa University', members: 18, meeting: 'Wed · 16:00' },
  { name: 'Women in engineering research', subject: 'Engineering', campus: 'Bahir Dar University', members: 12, meeting: 'Fri · 14:30' },
  { name: 'Economics reading room', subject: 'Economics', campus: 'Jimma University', members: 9, meeting: 'Tue · 17:00' },
]

export const students = [
  { name: 'Hana Mekonnen', field: 'Computer Science', campus: 'Hawassa University', achievement: 'Peer mentor · 2026' },
  { name: 'Mimi Tadesse', field: 'Electrical Engineering', campus: 'Addis Ababa University', achievement: 'Research poster finalist' },
  { name: 'Sara Abebe', field: 'Public Health', campus: 'University of Gondar', achievement: 'Community innovation award' },
  { name: 'Liya Girma', field: 'Agriculture', campus: 'Jimma University', achievement: 'Women in STEM fellow' },
]

export const researchGroups = [
  { name: 'Community health data lab', field: 'Public Health', members: 14, campus: 'University of Gondar' },
  { name: 'Accessible learning technologies', field: 'Computer Science', members: 11, campus: 'Addis Ababa University' },
  { name: 'Climate-smart agriculture', field: 'Agriculture', members: 17, campus: 'Hawassa University' },
]

export const scholarships = [
  { id: 'sample-grad-stem', title: 'East Africa Women in STEM Award', provider: 'SafeHer sample opportunity', country: 'Ethiopia', type: 'Postgraduate', funding: 'Full tuition · sample', eligibility: 'Women graduates in a STEM field; final-year students may explore eligibility.', deadline: '2027-03-15', description: 'A demonstration listing for students exploring graduate study in science and technology.', category: 'Scholarship' },
  { id: 'sample-undergrad', title: 'Emerging Women Scholars Grant', provider: 'SafeHer sample opportunity', country: 'Ethiopia', type: 'Undergraduate', funding: 'Study stipend · sample', eligibility: 'Undergraduate women in years 2–4 with a current university ID.', deadline: '2027-02-20', description: 'A fictional sample opportunity for practising scholarship discovery and planning.', category: 'Scholarship' },
  { id: 'sample-exchange', title: 'Regional Student Exchange', provider: 'SafeHer sample opportunity', country: 'Regional', type: 'Exchange', funding: 'Travel support · sample', eligibility: 'Currently enrolled students interested in regional academic exchange.', deadline: '2027-04-04', description: 'A fictional exchange programme listing used to demonstrate filters and saved items.', category: 'Exchange' },
  { id: 'sample-fellowship', title: 'Women Research Fellows', provider: 'SafeHer sample opportunity', country: 'International', type: 'Fellowship', funding: 'Research support · sample', eligibility: 'Women students with a faculty-supported research idea.', deadline: '2027-05-01', description: 'A sample fellowship record. Provider details and application are not verified.', category: 'Fellowship' },
  { id: 'sample-internship', title: 'Digital Futures Internship', provider: 'SafeHer sample opportunity', country: 'Ethiopia', type: 'Internship', funding: 'Paid · sample', eligibility: 'Final-year students in technology, data, or design programmes.', deadline: '2027-01-30', description: 'A fictional internship listing for demonstrating search and application planning.', category: 'Internship' },
]

export const competitions = [
  { title: 'Campus Changemakers Challenge', focus: 'Student-led community solutions', closes: '2027-02-25', stage: 'Idea stage' },
  { title: 'Women Build Digital', focus: 'Technology prototypes', closes: '2027-04-12', stage: 'Prototype stage' },
  { title: 'Green Enterprise Sprint', focus: 'Climate-smart business ideas', closes: '2027-05-08', stage: 'Open call' },
]

export const academyCourses = [
  { id: 'leadership', title: 'Leadership foundations', category: 'Leadership', lessons: 6, duration: '3 hours', progress: 2, description: 'Practise goal setting, collaborative leadership, and confident decision-making.' },
  { id: 'speaking', title: 'Public speaking studio', category: 'Communication', lessons: 5, duration: '2 hours', progress: 1, description: 'Build clear messages and deliver a short, well-structured talk.' },
  { id: 'digital', title: 'Digital confidence & AI basics', category: 'Technology', lessons: 7, duration: '4 hours', progress: 0, description: 'Explore digital safety, responsible AI, and practical productivity tools.' },
  { id: 'finance', title: 'Financial literacy essentials', category: 'Finance', lessons: 5, duration: '2.5 hours', progress: 0, description: 'Create a simple budget and understand saving, borrowing, and planning.' },
  { id: 'career', title: 'Career readiness lab', category: 'Career', lessons: 4, duration: '2 hours', progress: 0, description: 'Prepare a CV, practise interview answers, and plan your next career step.' },
  { id: 'stem', title: 'Women in STEM: research skills', category: 'STEM', lessons: 6, duration: '3 hours', progress: 0, description: 'Learn research basics, source evaluation, and how to present findings.' },
]

export const jobs = [
  { id: 'sample-data-intern', title: 'Junior Data Intern', organization: 'SafeHer sample listing', location: 'Addis Ababa · Hybrid', type: 'Internship', field: 'Technology', deadline: '2027-02-15', description: 'Practice data cleaning and dashboard reporting with a small project team.' },
  { id: 'sample-research', title: 'Research Assistant', organization: 'SafeHer sample listing', location: 'Hawassa · On campus', type: 'Part-time', field: 'Research', deadline: '2027-03-08', description: 'Support literature reviews and participant scheduling for a sample project.' },
  { id: 'sample-design', title: 'Digital Product Design Trainee', organization: 'SafeHer sample listing', location: 'Remote · Ethiopia', type: 'Internship', field: 'Design', deadline: '2027-03-21', description: 'Contribute to prototype reviews and accessible interface patterns.' },
  { id: 'sample-community', title: 'Community Programme Assistant', organization: 'SafeHer sample listing', location: 'Bahir Dar · Hybrid', type: 'Graduate role', field: 'Community', deadline: '2027-04-02', description: 'Help coordinate events, student feedback sessions, and learning activities.' },
]

export const institutionData = [
  { month: 'Sep', learners: 410, scholarships: 62, mentors: 84, employment: 29 },
  { month: 'Oct', learners: 468, scholarships: 73, mentors: 96, employment: 35 },
  { month: 'Nov', learners: 530, scholarships: 81, mentors: 112, employment: 42 },
  { month: 'Dec', learners: 594, scholarships: 95, mentors: 127, employment: 53 },
]

export const regionalData = [
  { region: 'Addis Ababa', participation: 82, support: 64 },
  { region: 'Oromia', participation: 67, support: 58 },
  { region: 'Amhara', participation: 61, support: 52 },
  { region: 'Sidama', participation: 54, support: 47 },
  { region: 'Tigray', participation: 49, support: 44 },
]

export const universityCompareData = [
  { region: 'Addis Ababa University', participation: 82, support: 64 },
  { region: 'Hawassa University', participation: 74, support: 61 },
  { region: 'Bahir Dar University', participation: 68, support: 56 },
  { region: 'Jimma University', participation: 63, support: 52 },
  { region: 'Mekelle University', participation: 57, support: 49 },
]
