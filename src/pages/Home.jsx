import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Award, BookOpen, BriefcaseBusiness, GraduationCap, HeartHandshake, Lightbulb, Search, ShieldCheck, UsersRound } from 'lucide-react'
import SafeHerPhoto from '../components/SafeHerPhoto.jsx'
import { ServicesMarquee } from '../components/SafeHerMarquee.jsx'
import { modules, opportunities } from '../data.js'
import { useApp } from '../context/AppContext.jsx'
import SafeHerLogo from '../components/SafeHerLogo.jsx'

const targetAudiences = [
  { icon: GraduationCap, title: 'audienceUniversityStudents', text: 'audienceUniversityStudentsText' },
  { icon: Award, title: 'audienceHighAchievers', text: 'audienceHighAchieversText' },
  { icon: GraduationCap, title: 'audienceGraduates', text: 'audienceGraduatesText' },
  { icon: UsersRound, title: 'audienceLecturersMentors', text: 'audienceLecturersMentorsText' },
  { icon: Lightbulb, title: 'audienceEntrepreneurs', text: 'audienceEntrepreneursText' },
  { icon: ShieldCheck, title: 'audienceGenderOfficers', text: 'audienceGenderOfficersText' },
  { icon: BriefcaseBusiness, title: 'audienceUniversityAdmins', text: 'audienceUniversityAdminsText' },
  { icon: HeartHandshake, title: 'audienceGovernment', text: 'audienceGovernmentText' },
  { icon: UsersRound, title: 'audiencePartners', text: 'audiencePartnersText' },
  { icon: Award, title: 'audienceEmployers', text: 'audienceEmployersText' },
]

export default function Home() {
  const { t, language, toggleSavedItem } = useApp()
  const [query, setQuery] = useState('')
  const [storyIndex, setStoryIndex] = useState(0)
  const [sloganIndex, setSloganIndex] = useState(0)
  const slogans = [t('heroSloganOne'), t('heroSloganTwo'), t('heroSloganThree')]
  useEffect(() => {
    const timer = window.setInterval(() => setSloganIndex((current) => (current + 1) % slogans.length), 3600)
    return () => window.clearInterval(timer)
  }, [slogans.length])
  const stories = [
    { quote: '“Having one place to find a mentor, a scholarship, and people who understood my goals changed how I imagined my future.”', name: 'Hana M.', role: 'Computer science student, Hawassa', initial: 'H', image: 'https://images.pexels.com/photos/13597866/pexels-photo-13597866.jpeg?auto=compress&cs=tinysrgb&w=1000' },
    { quote: '“My research group became a place where we could ask questions, share drafts, and make each other braver.”', name: 'Mimi T.', role: 'Engineering student, Addis Ababa', initial: 'M', image: 'https://images.pexels.com/photos/18402554/pexels-photo-18402554.jpeg?auto=compress&cs=tinysrgb&w=1000' },
    { quote: '“I found the courage to apply for an opportunity I once thought was meant for someone else.”', name: 'Sara A.', role: 'Economics student, Dire Dawa', initial: 'S', image: 'https://images.pexels.com/photos/13597862/pexels-photo-13597862.jpeg?auto=compress&cs=tinysrgb&w=1000' },
  ]
  const visibleOpportunities = useMemo(() => opportunities.filter((item) => `${item.title} ${item.type} ${item.place}`.toLowerCase().includes(query.toLowerCase())), [query])
  const benefits = [
    { icon: ShieldCheck, title: t('benefitSafety'), text: t('benefitSafetyText') },
    { icon: BookOpen, title: t('benefitEducation'), text: t('benefitEducationText') },
    { icon: Award, title: t('benefitScholarships'), text: t('benefitScholarshipsText') },
    { icon: UsersRound, title: t('benefitLeadership'), text: t('benefitLeadershipText') },
    { icon: Lightbulb, title: t('benefitEmpowerment'), text: t('benefitEmpowermentText') },
  ]
  return <>
    <section className="hero section-wrap">
      <div className="hero-copy">
        <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}><span className="eyebrow-dot"/>{t('empowerNext')}<span className="ethiopian-star">✦</span></motion.div>
        <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .08 }}>{t('heroTitle')}</motion.h1>
        <div className="hero-slogan" aria-live="polite"><span className="slogan-mark"/><AnimatePresence mode="wait" initial={false}><motion.span key={slogans[sloganIndex]} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -7 }} transition={{ duration: .28 }}>{slogans[sloganIndex]}</motion.span></AnimatePresence></div>
        <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .16 }}>{t('heroText')}</motion.p>
        <motion.div className="hero-buttons" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .23 }}><Link className="button button-solid" to="/auth">{t('getStarted')}<ArrowRight size={17}/></Link><a className="button button-quiet" href="#platform">{t('explore')}<ArrowDownRight size={17}/></a></motion.div>
        <div className="hero-social"><span className="social-mark"><UsersRound size={17}/></span><div><strong>{t('madeForHer')}</strong><small>{t('learningLeadership')}</small></div></div>
      </div>
      <motion.div className="hero-visual" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .65 }}><div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/><SafeHerPhoto className="hero-photo" image="https://upload.wikimedia.org/wikipedia/commons/8/8d/Students_Meeting.jpg" alt="Ethiopian women university students discussing their notes together" priority/><SafeHerPhoto className="hero-inset-photo" image="https://images.pexels.com/photos/32668040/pexels-photo-32668040.jpeg?auto=compress&cs=tinysrgb&w=700" alt="Female students in traditional clothing studying in a classroom"/><div className="floating-note note-top"><span className="note-icon"><GraduationCap size={17}/></span><span><strong>{t('academicExcellence')}</strong><small>{t('learnTogether')}</small></span></div><div className="floating-note note-bottom"><span className="note-icon note-gold"><Award size={17}/></span><span><strong>{t('scholarshipsOpportunities')}</strong><small>{t('makeNextMove')}</small></span><ArrowUpRight size={16}/></div><div className="floating-note note-side"><span className="note-icon"><UsersRound size={17}/></span><span><strong>{t('womenLeadership')}</strong><small>{t('herVoice')}</small></span></div><div className="floating-note note-safety"><span className="note-icon note-gold"><ShieldCheck size={17}/></span><span><strong>{t('safetySupport')}</strong><small>{t('startsByListening')}</small></span></div><span className="visual-label">ADDIS ABABA · ETHIOPIA</span><span className="photo-credit">Photo: Nebiyu.s / Wikimedia Commons · CC BY-SA 4.0</span></motion.div>
      <div className="hero-swoosh" aria-hidden="true"/>
    </section>

    <ServicesMarquee/>

    <section className="mission-band section-wrap"><div className="mission-intro"><span className="section-kicker">{t('sharedPurpose')}</span><h2>{t('whenSheRises')}<br/><em>{t('weMoveForward')}</em></h2></div><div className="mission-copy"><p>{t('missionCopy')}</p><a className="text-link" href="#vision">{t('knowUs')} <ArrowRight size={16}/></a></div><div className="mission-stat"><span>01</span><strong>{t('oneConnected')}<br/>{t('ecosystem')}</strong><div className="stat-line"/></div></section>

    <section className="vision-section section-wrap" id="vision"><div className="section-heading"><div><span className="section-kicker">{t('whySafeHer')}</span><h2>{t('builtAround')}<br/><em>{t('wholeJourney')}</em></h2></div><p>{t('wholeJourneyText')}</p></div><div className="vision-grid"><article className="vision-card vision-card-dark"><span className="card-index">01 / {t('vision')}</span><div className="vision-symbol"><span>◉</span><i/><b/></div><h3>{t('vision')}</h3><p>{t('visionText')}</p><span className="card-watermark">SHE</span></article><article className="vision-card vision-card-light"><span className="card-index">02 / {t('mission')}</span><div className="mission-symbol"><HeartHandshake size={27}/></div><h3>{t('mission')}</h3><p>{t('missionText')}</p><span className="card-watermark">RISE</span></article><div className="ethiopia-card"><div className="ethiopia-outline"><svg viewBox="0 0 190 190" aria-label="Abstract map of Ethiopia"><path d="m47 23 40-12 22 17 28-4 18 30-7 21 24 20-12 26-25 7-10 33-33 10-24-17-27 4-22-29 8-24-17-21 7-31 19-30Z" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/><path d="M48 53h104M29 91h151M45 129h115" stroke="currentColor" strokeWidth="1" opacity=".45"/><circle cx="90" cy="94" r="8" fill="#D99A24"/><circle cx="90" cy="94" r="3" fill="#191714"/></svg></div><span className="section-kicker">{t('rootedInEthiopia')}</span><h3>{t('oneHome')}<br/>{t('thousandHorizons')}</h3><span className="flag-stripe"><i/><i/><i/></span></div></div></section>

    <section className="platform-section" id="platform"><div className="section-wrap"><div className="section-heading platform-heading"><div><span className="section-kicker">{t('ecosystemLabel')}</span><h2>{t('modules')}<br/><em>{t('everyPossibility')}</em></h2></div><p>{t('modulesText')}</p></div><div className="module-grid">{modules.map((module, index) => {const Icon = module.icon; return <motion.article key={module.id} className={`module-card tint-${module.tint}`} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: index * .035 }}><SafeHerPhoto className="module-card-photo" image={module.image} alt={module.imageAlt}/><div className="module-card-content"><div className="module-top"><span>{module.letter}</span><Icon size={19}/></div><h3>{t(module.title)}</h3><p>{t(module.short)}</p><ul>{module.items.slice(0, 3).map((item) => <li key={item}>{t(item)}</li>)}</ul><Link className="module-explore" to={`/module/${module.id}`}>{t('explore')} <ArrowUpRight size={15}/></Link></div></motion.article>})}</div><div className="module-caption"><span className="connect-dot"/> {t('eightPathways')} <span className="caption-line"/> {t('growingWithHer')}</div></div></section>

    <section className="audience-section section-wrap"><div className="section-heading"><div><span className="section-kicker">{t('targetUsers')}</span><h2>{t('targetAudienceHeading')}</h2></div><p>{t('targetAudienceDescription')}</p></div><div className="audience-grid">{targetAudiences.map(({icon:Icon,title,text},index)=><article className={`audience-card audience-${index+1}`} key={title}><span className="audience-icon"><Icon size={19}/></span><span className="audience-index">{String(index+1).padStart(2,'0')}</span><h3>{t(title)}</h3><p>{t(text)}</p><span className="audience-rule"/></article>)}</div></section>

    <section className="benefits-section section-wrap"><div className="benefit-visual"><div className="benefit-ring"><div className="ring-center"><SafeHerLogo compact/><strong>SAFEHER</strong></div><SafeHerPhoto className="orbit-photo icon-education" image="https://images.pexels.com/photos/32668041/pexels-photo-32668041.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Ethiopian women attending a classroom session"/><SafeHerPhoto className="orbit-photo icon-leadership" image="https://images.pexels.com/photos/19113133/pexels-photo-19113133.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Ethiopian woman graduate"/><SafeHerPhoto className="orbit-photo icon-safety" image="https://images.pexels.com/photos/17698838/pexels-photo-17698838.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Ethiopian woman portrait"/><SafeHerPhoto className="orbit-photo icon-innovation" image="https://images.pexels.com/photos/40769842/pexels-photo-40769842.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Ethiopian woman entrepreneur at a local market"/></div><div className="benefit-caption">{t('pathConnected')}</div></div><div className="benefit-content"><span className="section-kicker">{t('difference')}</span><h2>{t('moreThanPlatform')}<br/><em>{t('networkMoves')}</em></h2><p className="benefit-intro">{t('benefitIntro')}</p><div className="benefit-list">{benefits.map(({ icon: Icon, title, text }, index) => <article key={title} className="benefit-item"><span className="benefit-number">0{index + 1}</span><span className="benefit-icon"><Icon size={18}/></span><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight size={16}/></article>)}</div></div></section>

    <section className="impact-section" id="impact"><div className="section-wrap impact-inner"><div className="impact-copy"><span className="section-kicker">{t('ourImpact')}</span><h2>{t('impactTitle')}<br/><em>{t('oneStepTime')}</em></h2><p>{t('impactText')}</p><a href="#stories" className="button button-outline">{t('seePossible')} <ArrowRight size={16}/></a><span className="impact-sparkle">✦</span></div><div className="impact-numbers"><article><span>01</span><strong><CountUp value={12}/>k<sup>+</sup></strong><p>{t('learners')}</p></article><article><span>02</span><strong><CountUp value={640}/></strong><p>{t('mentors')}</p></article><article><span>03</span><strong><CountUp value={280}/><sup>+</sup></strong><p>{t('opportunities')}</p></article><article><span>04</span><strong><CountUp value={36}/></strong><p>{t('communities')}</p></article></div></div></section>

    <section className="opportunity-section section-wrap"><div className="section-heading"><div><span className="section-kicker">{t('nextStep')}</span><h2>{t('findDoor')}<br/><em>{t('opensForYou')}</em></h2></div><Link className="text-link" to="/module/opportunities">{t('allOpportunities')} <ArrowRight size={16}/></Link></div><label className="opportunity-search"><Search size={18}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('search')}/><span>⌘ K</span></label><div className="opportunity-list">{visibleOpportunities.length ? visibleOpportunities.map((item) => <article className="opportunity-row" key={item.title}><span className="opportunity-icon"><GraduationCap size={20}/></span><div className="opportunity-main"><span className="opportunity-type">{t(item.type)} <i/> {t(item.tag)}</span><h3>{t(item.title)}</h3><p>{t(item.place)}</p></div><div className="opportunity-deadline"><small>{t('deadline')}</small><strong>{item.deadline}</strong></div><button className="round-link" onClick={() => toggleSavedItem(item.title)} aria-label={`${t('save')} ${t(item.title)}`}><ArrowUpRight size={17}/></button></article>) : <div className="empty-state">{t('noMatches')}</div>}</div></section>

    <section className="story-section section-wrap" id="stories"><div className="story-top"><span className="section-kicker">{t('herStory')}</span><span className="story-count">0{storyIndex+1} <i/> 03</span></div><div className="story-layout"><div className="story-art"><SafeHerPhoto className="story-photo" image={stories[storyIndex].image} alt={`Portrait accompanying ${stories[storyIndex].name}'s story`}/><span className="story-quote-mark">“</span><span className="story-art-caption">{t('futureHers')}<br/>{t('hersToShape')}</span></div><div className="story-copy"><span className="story-label"><span/> {t('studentVoices')}</span><h2>{t('storyTitle')}</h2><blockquote>{t(['storyQuoteOne','storyQuoteTwo','storyQuoteThree'][storyIndex])}</blockquote><div className="story-person-name"><span className="avatar story-avatar">{stories[storyIndex].initial}</span><div><strong>{stories[storyIndex].name}</strong><small>{t(['storyRoleOne','storyRoleTwo','storyRoleThree'][storyIndex])}</small></div></div><div className="story-arrows"><button className="icon-btn" aria-label={t('previousStory')} onClick={() => setStoryIndex((storyIndex + stories.length - 1) % stories.length)}><ArrowRight size={17} className="rotate-arrow"/></button><button className="icon-btn" aria-label={t('nextStory')} onClick={() => setStoryIndex((storyIndex + 1) % stories.length)}><ArrowRight size={17}/></button></div></div></div></section>

    <section className="partners-section"><div className="section-wrap partners-inner"><div><span className="section-kicker">{t('growingTogether')}</span><h2>{t('partners')}</h2><p>{t('partnersText')}</p></div><div className="partner-logos"><span>UNIVERSITY<br/><b>NETWORK</b></span><span className="partner-sun">✳ <b>WOMEN<br/>LEAD ETHIOPIA</b></span><span className="partner-blocks"><i/> <b>FUTURE<br/>FOUNDATION</b></span><span className="partner-orbit">◉ <b>IMPACT<br/>COLLECTIVE</b></span></div></div></section>
    <section className="closing-cta section-wrap"><div className="closing-pattern"/><span className="section-kicker">{t('futureSolo')}</span><h2>{t('letsMakeRoom')}<br/><em>{t('whatsNext')}</em></h2><Link className="button button-solid" to="/auth">{t('join')}<ArrowRight size={17}/></Link><span className="closing-star">✦</span></section>
  </>
}

function CountUp({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: .8 })
  const count = useMotionValue(0)
  const spring = useSpring(count, { stiffness: 70, damping: 22, mass: .8 })
  const rounded = useTransform(spring, (current) => Math.round(current).toLocaleString())
  useEffect(() => { if (inView) count.set(value) }, [count, inView, value])
  return <motion.span ref={ref}>{rounded}</motion.span>
}