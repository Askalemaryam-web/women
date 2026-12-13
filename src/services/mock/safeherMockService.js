export function getMockAIResponse(message) {
  const text = String(message).toLowerCase()
  if (text.includes('scholar')) return 'Start by checking eligibility, preparing a CV, transcript, reference, and personal statement, then set a personal deadline before the published closing date.'
  if (text.includes('cv') || text.includes('resume')) return 'For a strong CV, begin with a clear profile, education, relevant experience, projects, skills, and measurable achievements.'
  if (text.includes('mentor') || text.includes('appointment')) return 'Choose a mentor whose field matches your goal, review availability, and book a clear 30-minute topic-focused appointment.'
  if (text.includes('safety') || text.includes('emergency')) return 'If you are in immediate danger, contact a verified local emergency service directly. SafeHer can prepare safety tools, but this demo does not dispatch alerts.'
  return 'I can help you prepare for studies, scholarships, CVs, careers, mentorship, and safety planning. Tell me which goal you want to start with.'
}
