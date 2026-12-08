export const languageOptions = [
  { code: 'en', name: 'English', native: 'English', dir: 'ltr' },
  { code: 'am', name: 'Amharic', native: 'አማርኛ', dir: 'ltr' },
  { code: 'om', name: 'Afaan Oromo', native: 'Afaan Oromoo', dir: 'ltr' },
  { code: 'ti', name: 'Tigrinya', native: 'ትግርኛ', dir: 'ltr' },
  { code: 'so', name: 'Somali', native: 'Soomaali', dir: 'ltr' },
  { code: 'aa', name: 'Afar', native: 'Qafar', dir: 'ltr' },
  { code: 'sid', name: 'Sidama', native: 'Sidaamu Afoo', dir: 'ltr' },
  { code: 'wal', name: 'Wolaytta', native: 'Wolayttatto', dir: 'ltr' },
  { code: 'gm', name: 'Gamo', native: 'Gamootto', dir: 'ltr' },
  { code: 'had', name: 'Hadiyya', native: 'Hadiyyisa', dir: 'ltr' },
  { code: 'gur', name: 'Gurage (Sebat Bet)', native: 'Guragina', dir: 'ltr' },
]

const en = {
  home: 'Home', platform: 'Platform', impact: 'Our impact', dashboard: 'Dashboard', signIn: 'Sign in', join: 'Join SafeHer',
  heroEyebrow: 'A future shaped by her', heroTitle: 'Empowering Ethiopian women. Building a brighter future.',
  heroText: 'One connected space for learning, opportunity, safety, and the courage to lead. Built with Ethiopian women and youth, for every possibility ahead.',
  getStarted: 'Get started', explore: 'Explore the platform', vision: 'Our vision', mission: 'Our mission',
  visionText: 'An Ethiopia where every woman and girl can learn, lead, thrive, and live with dignity.',
  missionText: 'Connect women and youth to the knowledge, networks, opportunities, and support that help potential become progress.',
  modules: 'Eight ways to move forward', modulesText: 'A connected ecosystem, designed around the whole journey.',
  impactTitle: 'Possibility, in motion', impactText: 'Small steps become lasting change when we move forward together.',
  learners: 'Learners reached', mentors: 'Mentors & tutors', opportunities: 'Opportunities listed', communities: 'Campus communities',
  storyTitle: 'Her next chapter starts here', storyText: '“Having one place to find a mentor, a scholarship, and people who understood my goals changed how I imagined my future.”',
  storyName: 'Hana M.', storyRole: 'Computer science student, Hawassa', partners: 'Growing together', partnersText: 'Built for collaboration with universities, public institutions, and community partners.',
  safetyNote: 'Demo only: this frontend does not send reports to authorities or provide emergency response.',
  search: 'Search opportunities, lessons, and more', filter: 'All categories', apply: 'Explore opportunity', save: 'Save',
  dashboardTitle: 'Your SafeHer space', welcome: 'Welcome back', overview: 'Your learning and opportunities, at a glance.',
  progress: 'Learning progress', upcoming: 'Upcoming opportunities', notifications: 'Notifications', profile: 'Edit profile',
  signInTitle: 'Welcome to SafeHer', signInText: 'Sign in to your local demo account or create a new profile.', fullName: 'Full name', email: 'Email address', password: 'Password', role: 'I am joining as', continue: 'Continue', createAccount: 'Create demo account',
  saved: 'Saved to your profile', language: 'Language', theme: 'Dark appearance', allModules: 'All modules', learnMore: 'Learn more',
}

export const dictionaries = {
  en,
  am: { ...en, home: 'መነሻ', platform: 'መድረኩ', impact: 'ተጽዕኖአችን', dashboard: 'ዳሽቦርድ', signIn: 'ግባ', join: 'SafeHerን ተቀላቀል', heroEyebrow: 'በእሷ የተቀረጸ ወደፊት', heroTitle: 'የኢትዮጵያ ሴቶችን ማብቃት። የበለጸገ ወደፊት መገንባት።', heroText: 'ለትምህርት፣ ለእድል፣ ለደህንነት እና ለአመራር አንድ የተገናኘ ቦታ።', getStarted: 'ይጀምሩ', explore: 'መድረኩን ያስሱ', vision: 'ራዕያችን', mission: 'ተልዕኮአችን', modules: 'ወደፊት ለመሄድ ስምንት መንገዶች', impactTitle: 'እድል በእንቅስቃሴ ላይ', learners: 'የደረስንባቸው ተማሪዎች', mentors: 'አማካሪዎች እና አስተማሪዎች' },
  om: { ...en, home: 'Mana', platform: 'Waltajjii', impact: 'Dhiibbaa keenya', dashboard: 'Daashboordii', signIn: 'Seeni', join: 'SafeHer makami', heroEyebrow: 'Fuuldura isheen bocde', heroTitle: 'Dubartoota Itoophiyaa humneessuu. Fuuldura ifaa ijaaruu.', heroText: 'Bakka barnoota, carraa, nageenya fi hoggansa walitti fidu. Dubartootaa fi dargaggoota Itoophiyaaf waliin ijaarame.', getStarted: 'Jalqabi', explore: 'Waltajjicha ilaali', vision: 'Mul’ata keenya', mission: 'Ergama keenya', modules: 'Karaa saddeet gara fuulduraatti', impactTitle: 'Carraan sochii irra jira', learners: 'Barattoota qaqqabne', mentors: 'Gorsitootaa fi barsiisota' },
  ti: { ...en, home: 'መበገሲ', platform: 'መድረኽ', impact: 'ጽልዋና', dashboard: 'ዳሽቦርድ', signIn: 'እቶ', join: 'ናብ SafeHer ተጸንበር', heroEyebrow: 'ብኣኣ ዝተቐርጸ መጻኢ', heroTitle: 'ደቂ ኣንስትዮ ኢትዮጵያ ምብርታዕ። ብሩህ መጻኢ ምህናጽ።', heroText: 'ንትምህርቲ፣ ዕድል፣ ድሕነትን መሪሕነትን ዘራኽብ ቦታ።', getStarted: 'ጀምር', explore: 'መድረኽ ዳህስስ', vision: 'ራእይና', mission: 'ተልእኾና', modules: 'ንቕድሚት ንምኻድ ሸሞንተ መንገዲ', learners: 'ዝበጻሕናዮም ተማሃሮ', mentors: 'ኣለይትን መምህራንን' },
  so: { ...en, home: 'Bogga hore', platform: 'Madasha', impact: 'Saameynteenna', dashboard: 'Guddi', signIn: 'Soo gal', join: 'Ku biir SafeHer', heroEyebrow: 'Mustaqbal ay iyadu dhisto', heroTitle: 'Awood-siinta haweenka Itoobiya. Dhisidda mustaqbal ifaya.', heroText: 'Hal meel oo isku xidha waxbarashada, fursadaha, badbaadada iyo hoggaaminta.', getStarted: 'Bilow', explore: 'Baadh madasha', vision: 'Himiladeenna', mission: 'Hadafkeenna', modules: 'Sideed waddo oo horumar ah', impactTitle: 'Fursaddu way socotaa', learners: 'Ardayda aan gaadhnay', mentors: 'La-taliyeyaal iyo macallimiin' },
  aa: { ...en, home: 'Galii', platform: 'Maddari', impact: 'Ninni caddo', dashboard: 'Dashboard', signIn: 'Gey', join: 'SafeHer fan', heroEyebrow: 'Usuk elle gexxa mustaqbal', heroTitle: 'Itoobiyaan asaaku xayyos. Ixxiga mustaqbal gex.', heroText: 'Baritto, fursat, nagayni kee margaqa xiqta inki maddari.', getStarted: 'Bica', explore: 'Maddari wagta', vision: 'Ninni gita', mission: 'Ninni taama', modules: 'Gexsiinoh sidoc gita', impactTitle: 'Fursat gexxa', learners: 'Barittoh yanin', mentors: 'Maqan kee barsiisa' },
  sid: { ...en, home: 'Mine', platform: 'Leellishsha', impact: 'Noo buuxxa', dashboard: 'Dashboard', signIn: 'Eeshi', join: 'SafeHer-e ledo', heroEyebrow: 'Isinni uurrishshino gede', heroTitle: 'Itoophiyaa macciishshino noo assi. Albi boonsi assi.', heroText: 'Baratate, fushshate, soorrate nna uurrishshate mittu leellishsha.', getStarted: 'Hajji', explore: "Leellishsha la'i", vision: "Noo la'a", mission: 'Noo loosu', modules: 'Albi deemate woroonni', impactTitle: 'Fushshate soorrino', learners: 'Baratanchu', mentors: 'Maallimanna' },
  wal: { ...en, home: 'Keetta', platform: 'Oosuwa', impact: 'Nu gita', dashboard: 'Dashboard', signIn: 'Gel', join: 'SafeHer-ara gel', heroEyebrow: 'I iza ubbayda medhiyo', heroTitle: "Itoophiyaa macciyo minoothaa. Lo'o qassiya medhiyo.", heroText: 'Tamaaruwa, ootte, sarotettanne kaalethuwa issuwa giddon shiishshiya oosuwa.', getStarted: 'Dooma', explore: "Oosuwa be'a", vision: 'Nu ajjuuwa', mission: 'Nu oosuwa', modules: 'Sintta bidoosuwa gita', impactTitle: 'Ootte oosuwa', learners: 'Tamaaranchchata', mentors: 'Maallimanne' },
  gm: { ...en, home: 'Keetta', platform: 'Oosuwa', impact: 'Nuu oosuwa', dashboard: 'Dashboard', signIn: 'Gel', join: 'SafeHer-ara gel', heroEyebrow: 'I iza medhiyo', heroTitle: "Itoophiyaa macciyo minoothaa. Lo'o sintta medhiyo.", heroText: 'Tamaaruwa, ootte, sarotettanne kaalethuwa issuwa giddon shiishshiya oosuwa.', getStarted: 'Dooma', explore: "Oosuwa be'a", vision: 'Nuu ajjuuwa', mission: 'Nuu oosuwa', modules: 'Sintta gita', impactTitle: 'Ootte oosuwa', learners: 'Tamaaranchchata', mentors: 'Maallimanne' },
  had: { ...en, home: 'Mana', platform: 'Uta', impact: 'Noo maala', dashboard: 'Dashboard', signIn: 'Ena', join: 'SafeHer-a ledo', heroEyebrow: 'Ina usura wogaa', heroTitle: 'Itoophiyaa maccoomina adda. Laahora usura adda.', heroText: 'Barata, wogaa, baaxuwa aahi kullu itta uta.', getStarted: 'Bica', explore: "Uta la'a", vision: 'Noo wogaa', mission: 'Noo loosaa', modules: 'Usura hara', impactTitle: 'Wogaa usura', learners: 'Barattoota', mentors: 'Maallima' },
  gur: { ...en, home: 'ኣብያተ', platform: 'መድረኽ', impact: 'ጽልዋና', dashboard: 'ዳሽቦርድ', signIn: 'እቶ', join: 'SafeHer ተጸንበር', heroEyebrow: 'ብኣኣ ዝተሃንጸ መጻኢ', heroTitle: 'ደቂ ኣንስትዮ ኢትዮጵያ ምብርታዕ። ብሩህ መጻኢ ምህናጽ።', heroText: 'ንትምህርቲ፣ ዕድላት፣ ድሕነትን መሪሕነትን ዘራኽብ መድረኽ።', getStarted: 'ጀምር', explore: 'መድረኽ ዳህስስ', vision: 'ራእይና', mission: 'ተልእኾና', modules: 'ናብ ቅድሚት ሸሞንተ መንገዲ', impactTitle: 'ዕድል ብምንቅስቓስ', learners: 'ዝበጻሕናዮም ተማሃሮ', mentors: 'ኣማኸርቲን መምህራንን' },
}

export const translate = (language, key) => dictionaries[language]?.[key] ?? en[key] ?? key